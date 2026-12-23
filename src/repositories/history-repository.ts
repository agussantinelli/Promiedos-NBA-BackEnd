import { type Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type {
  AwardEntryDto,
  ChampionshipDto,
  ChampionshipLineupPlayerDto,
  DailyFactDto,
  FranchiseLogoEraDto,
  FranchiseRelocationDto,
  FranchiseRivalryDto,
  HistoricalRecordDto,
  HistoryAwardType,
  HistoryChampionshipLeague,
  HistoryLeagueFilter,
  HistoryPlayerEra,
  PlayerChampionshipAppearanceDto,
  RetiredJerseyDto,
  TeamHallOfFameDto,
  TeamHistoryProfileDto,
} from '../types/history';

export interface HistoryRepository {
  findAwardsByTypes(awardTypes: HistoryAwardType[]): Promise<AwardEntryDto[]>;
  findAwardsByPlayerId(playerId: number): Promise<AwardEntryDto[]>;
  findPlayerEraStatus(
    playerId: number,
  ): Promise<{ isActive: boolean; era: HistoryPlayerEra } | null>;
  findHistoricalRecordsByPlayerId(
    playerId: number,
  ): Promise<HistoricalRecordDto[]>;
  findRetiredJerseysByPlayerId(playerId: number): Promise<RetiredJerseyDto[]>;
  findPlayerChampionshipAppearances(
    playerId: number,
  ): Promise<PlayerChampionshipAppearanceDto[]>;
  findChampionships(league: HistoryLeagueFilter): Promise<ChampionshipDto[]>;
  findChampionshipsByFranchise(
    teamId: number,
    role: 'champion' | 'runner_up',
  ): Promise<ChampionshipDto[]>;
  findTeamHistoryProfile(teamId: number): Promise<TeamHistoryProfileDto | null>;
  findTeamHallOfFame(teamId: number): Promise<TeamHallOfFameDto[]>;
  findTeamRelocations(teamId: number): Promise<FranchiseRelocationDto[]>;
  findTeamHistoricalLogos(teamId: number): Promise<FranchiseLogoEraDto[]>;
  findTeamRetiredJerseys(teamId: number): Promise<RetiredJerseyDto[]>;
  findTeamRivalries(teamId: number): Promise<FranchiseRivalryDto[]>;
  findDailyFact(
    month: number,
    day: number,
    dayOfYear: number,
  ): Promise<DailyFactDto | null>;
}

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

function normalizeStringArray(
  value: string[] | string | null | undefined,
): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }
  if (typeof value === 'string') {
    try {
      const parsed: unknown = JSON.parse(value);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      return [];
    }
  }
  return [];
}

export function createHistoryRepository(
  database?: Kysely<Database>,
): HistoryRepository {
  const resolveDb = () => database ?? getDb();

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
    async findAwardsByTypes(awardTypes) {
      if (awardTypes.length === 0) {
        return [];
      }

      const rows = await resolveDb()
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
        ])
        .where('a.awardType', 'in', awardTypes)
        .orderBy('a.awardYear', 'desc')
        .orderBy('a.id', 'desc')
        .execute();

      return rows.map((row) => ({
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
      }));
    },

    async findChampionships(league) {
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

    async findChampionshipsByFranchise(teamId, role) {
      const column =
        role === 'champion' ? 'c.franchiseId' : 'c.runnerUpFranchiseId';
      const champs = await baseChampionshipSelect()
        .where(column, '=', teamId)
        .orderBy('c.year', 'desc')
        .orderBy('c.league', 'asc')
        .execute();
      return attachLineupsToChampionships(resolveDb(), champs);
    },

    async findTeamHistoryProfile(teamId) {
      const row = await resolveDb()
        .selectFrom('teamHistoryProfiles')
        .select([
          'teamId',
          'foundedYear',
          'originLeague',
          'previousNames',
          'primaryColor',
          'secondaryColor',
          'accentColor',
          'rivals',
          'motto',
          'historySummary',
          'idiosyncrasy',
        ])
        .where('teamId', '=', teamId)
        .executeTakeFirst();

      if (!row) {
        return null;
      }

      return {
        ...row,
        previousNames: normalizeStringArray(row.previousNames),
        rivals: normalizeStringArray(row.rivals),
      };
    },

    async findTeamHallOfFame(teamId) {
      return resolveDb()
        .selectFrom('teamHallOfFame as hof')
        .innerJoin('players as p', 'p.id', 'hof.playerId')
        .select([
          'hof.id',
          'hof.playerId',
          'p.firstName',
          'p.lastName',
          'p.photoUrl',
          'hof.inductionYear',
          'hof.roleSummary',
          'p.era',
        ])
        .where('hof.teamId', '=', teamId)
        .orderBy('hof.inductionYear', 'desc')
        .orderBy('p.lastName', 'asc')
        .execute();
    },

    async findAwardsByPlayerId(playerId) {
      const rows = await resolveDb()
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
        ])
        .where('a.playerId', '=', playerId)
        .orderBy('a.awardYear', 'desc')
        .orderBy('a.id', 'desc')
        .execute();

      return rows.map((row) => ({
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
      }));
    },

    async findPlayerEraStatus(playerId) {
      const row = await resolveDb()
        .selectFrom('players')
        .select(['isActive', 'era'])
        .where('id', '=', playerId)
        .executeTakeFirst();

      return row ?? null;
    },

    async findHistoricalRecordsByPlayerId(playerId) {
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

    async findRetiredJerseysByPlayerId(playerId) {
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

    async findPlayerChampionshipAppearances(playerId) {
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

    async findTeamRelocations(teamId) {
      return resolveDb()
        .selectFrom('franchiseRelocations')
        .select([
          'id',
          'orderIndex',
          'startYear',
          'endYear',
          'city',
          'teamName',
          'leagueAtTime',
          'arenaName',
          'notes',
        ])
        .where('teamId', '=', teamId)
        .orderBy('orderIndex', 'asc')
        .execute();
    },

    async findTeamHistoricalLogos(teamId) {
      return resolveDb()
        .selectFrom('franchiseLogos')
        .select([
          'id',
          'startYear',
          'endYear',
          'eraLabel',
          'logoUrl',
          'description',
        ])
        .where('teamId', '=', teamId)
        .orderBy('startYear', 'asc')
        .execute();
    },

    async findTeamRetiredJerseys(teamId) {
      const rows = await resolveDb()
        .selectFrom('retiredJerseys')
        .select([
          'id',
          'jerseyNumber',
          'honoreeName',
          'playerId',
          'retiredYear',
          'role',
          'notes',
        ])
        .where('teamId', '=', teamId)
        .orderBy('retiredYear', 'desc')
        .orderBy('id', 'asc')
        .execute();

      return rows.map((row) => ({ ...row, team: null }));
    },

    async findTeamRivalries(teamId) {
      const rows = await resolveDb()
        .selectFrom('franchiseRivalries as r')
        .innerJoin('teams as t1', 't1.id', 'r.firstTeamId')
        .innerJoin('teams as t2', 't2.id', 'r.secondTeamId')
        .select([
          'r.id',
          'r.slug',
          'r.title',
          'r.eraPeak',
          'r.playoffSeriesCount',
          'r.summary',
          'r.signatureMoment',
          'r.firstTeamId',
          't1.id as t1Id',
          't1.name as t1Name',
          't1.abbreviation as t1Abbr',
          't1.city as t1City',
          't1.logoUrl as t1Logo',
          't2.id as t2Id',
          't2.name as t2Name',
          't2.abbreviation as t2Abbr',
          't2.city as t2City',
          't2.logoUrl as t2Logo',
        ])
        .where((eb) =>
          eb.or([
            eb('r.firstTeamId', '=', teamId),
            eb('r.secondTeamId', '=', teamId),
          ]),
        )
        .orderBy('r.playoffSeriesCount', 'desc')
        .execute();

      return rows.map((row) => {
        const useSecond = row.firstTeamId === teamId;
        return {
          id: row.id,
          slug: row.slug,
          title: row.title,
          eraPeak: row.eraPeak,
          playoffSeriesCount: row.playoffSeriesCount,
          summary: row.summary,
          signatureMoment: row.signatureMoment,
          opponent: useSecond
            ? {
                id: row.t2Id,
                name: row.t2Name,
                abbreviation: row.t2Abbr,
                city: row.t2City,
                logoUrl: row.t2Logo ?? null,
              }
            : {
                id: row.t1Id,
                name: row.t1Name,
                abbreviation: row.t1Abbr,
                city: row.t1City,
                logoUrl: row.t1Logo ?? null,
              },
        };
      });
    },

    async findDailyFact(month, day, dayOfYear) {
      const allFacts = await resolveDb()
        .selectFrom('dailyFacts')
        .select([
          'id',
          'month',
          'day',
          'year',
          'league',
          'title',
          'description',
          'relatedTeamId',
          'relatedPlayerId',
        ])
        .orderBy('id', 'asc')
        .execute();

      if (allFacts.length === 0) {
        return null;
      }

      const seed = dayOfYear * 31 + month * 17 + day;
      const index = ((seed * 2654435761) >>> 0) % allFacts.length;
      return allFacts[index] ?? null;
    },
  };
}

export const historyRepository = createHistoryRepository();
