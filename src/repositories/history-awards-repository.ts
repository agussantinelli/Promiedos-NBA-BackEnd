import type { Kysely } from 'kysely';
import type { Database } from '../db/schema';
import type {
  AwardEntryDto,
  ChampionshipDto,
  ChampionshipLineupPlayerDto,
  HistoryAwardType,
  HistoryChampionshipLeague,
  HistoryLeagueFilter,
  HistoryPlayerEra,
  HistoricalRecordDto,
  PlayerChampionshipAppearanceDto,
  RetiredJerseyDto,
} from '../types/history';

const POSITION_ORDER: Record<string, number> = {
  PG: 1,
  SG: 2,
  SF: 3,
  PF: 4,
  C: 5,
};

interface ChampionshipJoinRow {
  id: number;
  league: HistoryChampionshipLeague;
  year: number;
  franchiseId: number | null;
  teamNameAtTime: string;
  franchiseAbbreviation: string | null;
  franchiseLogoUrl: string | null;
  runnerUpFranchiseId: number | null;
  runnerUpName: string;
  seriesScore: string;
  coachName: string | null;
  finalsMvpPlayerId: number | null;
  finalsMvpFirstName: string | null;
  finalsMvpLastName: string | null;
  sixthManName: string | null;
  sixthManPlayerId: number | null;
  sixthManNotes: string | null;
  finalsMvpStats: string | null;
}

interface AwardJoinRow {
  id: number;
  playerId: number;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  awardType: HistoryAwardType;
  awardYear: number;
  inductionYear: number | null;
  notes: string | null;
  teamId: number | null;
  teamName: string | null;
  teamAbbreviation: string | null;
  teamCity: string | null;
  teamLogoUrl: string | null;
}

function mapAwardRow(row: AwardJoinRow): AwardEntryDto {
  return {
    id: row.id,
    playerId: row.playerId,
    firstName: row.firstName,
    lastName: row.lastName,
    photoUrl: row.photoUrl,
    awardType: row.awardType,
    league:
      row.awardType === 'RING_ABA' || Boolean(row.notes?.includes('ABA'))
        ? 'ABA'
        : 'NBA',
    awardYear: row.awardYear,
    inductionYear: row.inductionYear,
    notes: row.notes,
    team:
      row.teamId !== null &&
      row.teamName !== null &&
      row.teamAbbreviation !== null &&
      row.teamCity !== null
        ? {
            id: row.teamId,
            name: row.teamName,
            abbreviation: row.teamAbbreviation,
            city: row.teamCity,
            logoUrl: row.teamLogoUrl ?? null,
          }
        : null,
  };
}

async function attachLineupsToChampionships(
  database: Kysely<Database>,
  champs: ChampionshipJoinRow[],
): Promise<ChampionshipDto[]> {
  if (champs.length === 0) {
    return [];
  }

  const champIds = champs.map((c) => c.id);
  const lineupRows = await database
    .selectFrom('championshipLineups as cl')
    .innerJoin('players as p', 'p.id', 'cl.playerId')
    .select([
      'cl.championshipId',
      'cl.playerId',
      'p.firstName',
      'p.lastName',
      'p.photoUrl',
      'cl.position',
      'cl.isFinalsMvp',
    ])
    .where('cl.championshipId', 'in', champIds)
    .execute();

  const lineupByChampId = new Map<number, ChampionshipLineupPlayerDto[]>();
  for (const row of lineupRows) {
    const list = lineupByChampId.get(row.championshipId) ?? [];
    list.push({
      playerId: row.playerId,
      firstName: row.firstName,
      lastName: row.lastName,
      photoUrl: row.photoUrl,
      position: row.position,
      isFinalsMvp: row.isFinalsMvp,
    });
    lineupByChampId.set(row.championshipId, list);
  }

  for (const list of lineupByChampId.values()) {
    list.sort(
      (a, b) =>
        (POSITION_ORDER[a.position] ?? 9) - (POSITION_ORDER[b.position] ?? 9),
    );
  }

  return champs.map((c) => ({
    id: c.id,
    league: c.league,
    year: c.year,
    franchiseId: c.franchiseId,
    teamNameAtTime: c.teamNameAtTime,
    franchiseAbbreviation: c.franchiseAbbreviation ?? null,
    franchiseLogoUrl: c.franchiseLogoUrl ?? null,
    runnerUpFranchiseId: c.runnerUpFranchiseId,
    runnerUpName: c.runnerUpName,
    seriesScore: c.seriesScore,
    coachName: c.coachName,
    finalsMvp:
      c.finalsMvpPlayerId !== null &&
      c.finalsMvpFirstName !== null &&
      c.finalsMvpLastName !== null
        ? {
            playerId: c.finalsMvpPlayerId,
            firstName: c.finalsMvpFirstName,
            lastName: c.finalsMvpLastName,
          }
        : null,
    sixthManName: c.sixthManName,
    sixthManPlayerId: c.sixthManPlayerId,
    sixthManNotes: c.sixthManNotes,
    finalsMvpStats: c.finalsMvpStats,
    lineup: lineupByChampId.get(c.id) ?? [],
  }));
}

export function createHistoryAwardsRepository(
  resolveDb: () => Kysely<Database>,
) {
  const baseAwardSelect = () =>
    resolveDb()
      .selectFrom('awards as a')
      .innerJoin('players as p', 'p.id', 'a.playerId')
      .leftJoin('teams as t', 't.id', 'a.teamId')
      .select([
        'a.id',
        'a.playerId',
        'p.firstName',
        'p.lastName',
        'p.photoUrl',
        'a.awardType',
        'a.awardYear',
        'a.inductionYear',
        'a.notes',
        't.id as teamId',
        't.name as teamName',
        't.abbreviation as teamAbbreviation',
        't.city as teamCity',
        't.logoUrl as teamLogoUrl',
      ]);

  const baseChampionshipSelect = () =>
    resolveDb()
      .selectFrom('championships as c')
      .leftJoin('teams as ft', 'ft.id', 'c.franchiseId')
      .leftJoin('players as fm', 'fm.id', 'c.finalsMvpPlayerId')
      .select([
        'c.id',
        'c.league',
        'c.year',
        'c.franchiseId',
        'c.teamNameAtTime',
        'ft.abbreviation as franchiseAbbreviation',
        'ft.logoUrl as franchiseLogoUrl',
        'c.runnerUpFranchiseId',
        'c.runnerUpName',
        'c.seriesScore',
        'c.coachName',
        'c.finalsMvpPlayerId',
        'c.sixthManName',
        'c.sixthManPlayerId',
        'c.sixthManNotes',
        'c.finalsMvpStats',
        'fm.firstName as finalsMvpFirstName',
        'fm.lastName as finalsMvpLastName',
      ]);

  return {
    async findAwardsByTypes(
      awardTypes: HistoryAwardType[],
    ): Promise<AwardEntryDto[]> {
      if (awardTypes.length === 0) {
        return [];
      }
      const rows = await baseAwardSelect()
        .where('a.awardType', 'in', awardTypes)
        .orderBy('a.awardYear', 'desc')
        .orderBy('a.id', 'desc')
        .execute();
      return rows.map(mapAwardRow);
    },

    async findAwardsByPlayerId(playerId: number): Promise<AwardEntryDto[]> {
      const rows = await baseAwardSelect()
        .where('a.playerId', '=', playerId)
        .orderBy('a.awardYear', 'desc')
        .orderBy('a.id', 'desc')
        .execute();
      return rows.map(mapAwardRow);
    },

    async findPlayerEraStatus(
      playerId: number,
    ): Promise<{ isActive: boolean; era: HistoryPlayerEra } | null> {
      const row = await resolveDb()
        .selectFrom('players')
        .select(['isActive', 'era'])
        .where('id', '=', playerId)
        .executeTakeFirst();
      return row ?? null;
    },

    async findHistoricalRecordsByPlayerId(
      playerId: number,
    ): Promise<HistoricalRecordDto[]> {
      const rows = await resolveDb()
        .selectFrom('historicalRecords as r')
        .leftJoin('teams as t', 't.id', 'r.teamId')
        .select([
          'r.id',
          'r.category',
          'r.title',
          'r.description',
          'r.recordValue',
          'r.recordYear',
          't.id as teamId',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
        ])
        .where('r.playerId', '=', playerId)
        .orderBy('r.recordYear', 'desc')
        .orderBy('r.id', 'asc')
        .execute();

      return rows.map((row) => ({
        id: row.id,
        category: row.category,
        title: row.title,
        description: row.description,
        recordValue: row.recordValue,
        recordYear: row.recordYear,
        team:
          row.teamId !== null &&
          row.teamName !== null &&
          row.teamAbbreviation !== null &&
          row.teamCity !== null
            ? {
                id: row.teamId,
                name: row.teamName,
                abbreviation: row.teamAbbreviation,
                city: row.teamCity,
                logoUrl: row.teamLogoUrl ?? null,
              }
            : null,
      }));
    },

    async findRetiredJerseysByPlayerId(
      playerId: number,
    ): Promise<RetiredJerseyDto[]> {
      const rows = await resolveDb()
        .selectFrom('retiredJerseys as rj')
        .innerJoin('teams as t', 't.id', 'rj.teamId')
        .select([
          'rj.id',
          'rj.jerseyNumber',
          'rj.honoreeName',
          'rj.playerId',
          'rj.retiredYear',
          'rj.role',
          'rj.notes',
          't.id as teamId',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
        ])
        .where('rj.playerId', '=', playerId)
        .orderBy('rj.retiredYear', 'desc')
        .execute();

      return rows.map((row) => ({
        id: row.id,
        jerseyNumber: row.jerseyNumber,
        honoreeName: row.honoreeName,
        playerId: row.playerId,
        retiredYear: row.retiredYear,
        role: row.role,
        notes: row.notes,
        team: {
          id: row.teamId,
          name: row.teamName,
          abbreviation: row.teamAbbreviation,
          city: row.teamCity,
          logoUrl: row.teamLogoUrl ?? null,
        },
      }));
    },

    async findPlayerChampionshipAppearances(
      playerId: number,
    ): Promise<PlayerChampionshipAppearanceDto[]> {
      const starterRows = await resolveDb()
        .selectFrom('championshipLineups as cl')
        .innerJoin('championships as c', 'c.id', 'cl.championshipId')
        .leftJoin('teams as ft', 'ft.id', 'c.franchiseId')
        .select([
          'c.id as championshipId',
          'c.league',
          'c.year',
          'c.teamNameAtTime',
          'ft.abbreviation as franchiseAbbreviation',
          'ft.logoUrl as franchiseLogoUrl',
          'c.runnerUpName',
          'c.seriesScore',
          'cl.position',
          'cl.isFinalsMvp',
        ])
        .where('cl.playerId', '=', playerId)
        .execute();

      const sixthManRows = await resolveDb()
        .selectFrom('championships as c')
        .leftJoin('teams as ft', 'ft.id', 'c.franchiseId')
        .select([
          'c.id as championshipId',
          'c.league',
          'c.year',
          'c.teamNameAtTime',
          'ft.abbreviation as franchiseAbbreviation',
          'ft.logoUrl as franchiseLogoUrl',
          'c.runnerUpName',
          'c.seriesScore',
        ])
        .where('c.sixthManPlayerId', '=', playerId)
        .execute();

      const byChampId = new Map<number, PlayerChampionshipAppearanceDto>();
      for (const row of starterRows) {
        byChampId.set(row.championshipId, {
          championshipId: row.championshipId,
          league: row.league,
          year: row.year,
          teamNameAtTime: row.teamNameAtTime,
          franchiseAbbreviation: row.franchiseAbbreviation ?? null,
          franchiseLogoUrl: row.franchiseLogoUrl ?? null,
          runnerUpName: row.runnerUpName,
          seriesScore: row.seriesScore,
          role: 'STARTER',
          position: row.position,
          isFinalsMvp: row.isFinalsMvp,
        });
      }
      for (const row of sixthManRows) {
        if (!byChampId.has(row.championshipId)) {
          byChampId.set(row.championshipId, {
            championshipId: row.championshipId,
            league: row.league,
            year: row.year,
            teamNameAtTime: row.teamNameAtTime,
            franchiseAbbreviation: row.franchiseAbbreviation ?? null,
            franchiseLogoUrl: row.franchiseLogoUrl ?? null,
            runnerUpName: row.runnerUpName,
            seriesScore: row.seriesScore,
            role: 'SIXTH_MAN',
            position: null,
            isFinalsMvp: false,
          });
        }
      }

      return Array.from(byChampId.values()).sort(
        (a, b) => b.year - a.year || a.league.localeCompare(b.league),
      );
    },

    async findChampionships(
      league: HistoryLeagueFilter,
    ): Promise<ChampionshipDto[]> {
      let query = baseChampionshipSelect();
      if (league === 'nba') {
        query = query.where('c.league', '=', 'NBA');
      } else if (league === 'aba') {
        query = query.where('c.league', '=', 'ABA');
      }
      const champs = await query
        .orderBy('c.year', 'desc')
        .orderBy('c.league', 'asc')
        .execute();
      return attachLineupsToChampionships(resolveDb(), champs);
    },

    async findChampionshipsByFranchise(
      teamId: number,
      role: 'champion' | 'runner_up',
    ): Promise<ChampionshipDto[]> {
      const column =
        role === 'champion' ? 'c.franchiseId' : 'c.runnerUpFranchiseId';
      const champs = await baseChampionshipSelect()
        .where(column, '=', teamId)
        .orderBy('c.year', 'desc')
        .orderBy('c.league', 'asc')
        .execute();
      return attachLineupsToChampionships(resolveDb(), champs);
    },
  };
}
