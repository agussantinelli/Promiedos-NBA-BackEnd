import { sql } from 'kysely';
import type { BroadcasterInfo } from '../db/schema';
import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type {
  ExternalGameSnapshot,
  NbaDataProvider,
} from '../providers/nba-provider';
import { getNbaTodayDateString } from '../utils/nba-date';

export interface LiveSyncRepository {
  findActiveSeasonId(): Promise<number | null>;
  findTeamIdMap(): Promise<Map<string, number>>;
  upsertGame(
    seasonId: number | null,
    homeTeamId: number,
    awayTeamId: number,
    snapshot: ExternalGameSnapshot,
  ): Promise<void>;
  updateNbaCupWinner(winnerAbbreviation: string | null): Promise<void>;
}

export interface LiveSyncResult {
  date: string;
  syncedGames: number;
  syncedStandings: number;
}

export class LiveSyncService {
  private readonly provider: NbaDataProvider;
  private readonly repository: LiveSyncRepository;
  private readonly cache: CacheStore;

  constructor(
    provider: NbaDataProvider,
    repository: LiveSyncRepository,
    cache: CacheStore = defaultCacheStore,
  ) {
    this.provider = provider;
    this.repository = repository;
    this.cache = cache;
  }

  private shiftDate(dateStr: string, deltaDays: number): string {
    const [year, month, day] = dateStr.split('-').map(Number);
    const utc = new Date(Date.UTC(year, month - 1, day + deltaDays));
    return utc.toISOString().slice(0, 10);
  }

  private async upsertSnapshots(
    snapshots: ExternalGameSnapshot[],
  ): Promise<number> {
    const [seasonId, teamMap] = await Promise.all([
      this.repository.findActiveSeasonId(),
      this.repository.findTeamIdMap(),
    ]);

    const seen = new Set<string>();
    let syncedGames = 0;

    for (const snapshot of snapshots) {
      if (seen.has(snapshot.externalId)) {
        continue;
      }
      seen.add(snapshot.externalId);

      const homeTeamId = teamMap.get(snapshot.homeTeamAbbreviation);
      const awayTeamId = teamMap.get(snapshot.awayTeamAbbreviation);
      if (!homeTeamId || !awayTeamId) {
        continue;
      }

      await this.repository.upsertGame(
        seasonId,
        homeTeamId,
        awayTeamId,
        snapshot,
      );
      syncedGames++;
    }

    return syncedGames;
  }

  async syncDate(dateStr: string): Promise<number> {
    const prevDate = this.shiftDate(dateStr, -1);
    const [currentGames, prevGames] = await Promise.all([
      this.provider.fetchScoreboardByDate(dateStr),
      this.provider.fetchScoreboardByDate(prevDate),
    ]);

    const syncedGames = await this.upsertSnapshots([
      ...prevGames,
      ...currentGames,
    ]);

    this.cache.delete('games:live');
    this.cache.delete(`games:date:${dateStr}`);
    return syncedGames;
  }

  async syncTeamRecentGames(
    teamAbbreviation: string,
    limit = 10,
  ): Promise<number> {
    if (!this.provider.fetchTeamRecentGames) {
      return 0;
    }
    const snapshots = await this.provider.fetchTeamRecentGames(
      teamAbbreviation,
      limit,
    );
    return this.upsertSnapshots(snapshots);
  }

  async syncToday(now: Date = new Date()): Promise<LiveSyncResult> {
    const date = getNbaTodayDateString(now);
    const [syncedGames, standings] = await Promise.all([
      this.syncDate(date),
      this.provider.fetchStandings().catch(() => []),
    ]);

    const cupWinner =
      standings.find((entry) => entry.isNbaCupWinner)?.teamAbbreviation ?? null;
    if (cupWinner) {
      await this.repository.updateNbaCupWinner(cupWinner);
    }

    this.cache.set('standings:lastSync', date, CACHE_TTL_MS.STANDINGS);

    return {
      date,
      syncedGames,
      syncedStandings: standings.length,
    };
  }
}

export function createLiveSyncRepository(
  getDbFn: () => import('kysely').Kysely<import('../db/schema').Database>,
): LiveSyncRepository {
  return {
    async findActiveSeasonId() {
      const row = await getDbFn()
        .selectFrom('seasons')
        .select(['id'])
        .where('isActive', '=', true)
        .executeTakeFirst();
      return row?.id ?? null;
    },

    async findTeamIdMap() {
      const rows = await getDbFn()
        .selectFrom('teams')
        .select(['id', 'abbreviation'])
        .execute();
      return new Map(
        rows.map((row) => [row.abbreviation.toUpperCase(), row.id]),
      );
    },

    async upsertGame(seasonId, homeTeamId, awayTeamId, snapshot) {
      const broadcastersJson = sql<
        BroadcasterInfo[]
      >`${JSON.stringify(snapshot.broadcasters)}::jsonb`;
      const updateFields: Record<string, unknown> = {
        homeScore: snapshot.homeScore,
        awayScore: snapshot.awayScore,
        status: snapshot.status,
        period: snapshot.period,
        clock: snapshot.clock,
        scheduledAt: snapshot.scheduledAt,
      };
      if (snapshot.quarterScores !== null) {
        updateFields.quarterScores = snapshot.quarterScores;
      }
      if (snapshot.broadcasters.length > 0) {
        updateFields.broadcasters = broadcastersJson;
      }

      await getDbFn()
        .insertInto('games')
        .values({
          externalId: snapshot.externalId,
          seasonId,
          homeTeamId,
          awayTeamId,
          homeScore: snapshot.homeScore,
          awayScore: snapshot.awayScore,
          status: snapshot.status,
          period: snapshot.period,
          clock: snapshot.clock,
          quarterScores: snapshot.quarterScores,
          broadcasters: broadcastersJson,
          scheduledAt: snapshot.scheduledAt,
        })
        .onConflict((oc) => oc.column('externalId').doUpdateSet(updateFields))
        .execute();
    },

    async updateNbaCupWinner(winnerAbbreviation) {
      const db = getDbFn();
      await db.transaction().execute(async (trx) => {
        await trx.updateTable('teams').set({ isNbaCupWinner: false }).execute();
        if (winnerAbbreviation) {
          await trx
            .updateTable('teams')
            .set({ isNbaCupWinner: true })
            .where('abbreviation', '=', winnerAbbreviation)
            .execute();
        }
      });
    },
  };
}
