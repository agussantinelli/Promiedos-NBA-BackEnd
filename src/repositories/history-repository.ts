import { type Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type {
  AwardEntryDto,
  ChampionshipDto,
  ChampionshipLineupPlayerDto,
  DailyFactDto,
  HistoryAwardType,
  HistoryChampionshipLeague,
  HistoryLeagueFilter,
  TeamHallOfFameDto,
  TeamHistoryProfileDto,
} from '../types/history';

export interface HistoryRepository {
  findAwardsByTypes(awardTypes: HistoryAwardType[]): Promise<AwardEntryDto[]>;
  findChampionships(league: HistoryLeagueFilter): Promise<ChampionshipDto[]>;
  findChampionshipsByFranchise(
    teamId: number,
    role: 'champion' | 'runner_up',
  ): Promise<ChampionshipDto[]>;
  findTeamHistoryProfile(teamId: number): Promise<TeamHistoryProfileDto | null>;
  findTeamHallOfFame(teamId: number): Promise<TeamHallOfFameDto[]>;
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
    lineup: lineupByChampId.get(c.id) ?? [],
  }));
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

      return row ?? null;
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

    async findDailyFact(month, day, dayOfYear) {
      const exact = await resolveDb()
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
        .where('month', '=', month)
        .where('day', '=', day)
        .orderBy('year', 'desc')
        .orderBy('id', 'asc')
        .executeTakeFirst();

      if (exact) {
        return exact;
      }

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

      return allFacts[dayOfYear % allFacts.length] ?? null;
    },
  };
}

export const historyRepository = createHistoryRepository();
