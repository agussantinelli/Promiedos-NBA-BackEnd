import { type Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database, IconicSquadStarter } from '../db/schema';
import type {
  AwardEntryDto,
  ChampionshipDto,
  ChampionshipLineupPlayerDto,
  DailyFactDto,
  FranchiseLegendDto,
  FranchiseLogoEraDto,
  FranchiseRelocationDto,
  FranchiseRivalryDto,
  HistoricalRecordDto,
  HistoricalStoryDto,
  HistoryAwardType,
  HistoryChampionshipLeague,
  HistoryLeagueFilter,
  HistoryPlayerEra,
  IconicSquadDto,
  IconicSquadsFilter,
  PlayerChampionshipAppearanceDto,
  RetiredJerseyDto,
  StoriesFilter,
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
  findStories(filters?: StoriesFilter): Promise<HistoricalStoryDto[]>;
  findStoryBySlug(slug: string): Promise<HistoricalStoryDto | null>;
  findIconicSquads(filters?: IconicSquadsFilter): Promise<IconicSquadDto[]>;
  findFranchiseLegendsByTeamId(teamId: number): Promise<FranchiseLegendDto[]>;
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

    async findStories(filters) {
      let query = resolveDb()
        .selectFrom('historicalStories')
        .select([
          'id',
          'slug',
          'title',
          'category',
          'era',
          'league',
          'year',
          'summary',
          'bodyMarkdown',
          'relatedTeamIds',
          'featured',
        ]);

      if (filters?.category) {
        query = query.where('category', '=', filters.category);
      }
      if (filters?.era) {
        query = query.where('era', '=', filters.era);
      }

      const rows = await query
        .orderBy('featured', 'desc')
        .orderBy('year', 'desc')
        .orderBy('id', 'asc')
        .execute();

      const parseTeamIds = (raw: unknown): number[] => {
        if (Array.isArray(raw)) {
          return raw.map(Number).filter((n) => Number.isInteger(n) && n > 0);
        }
        if (typeof raw === 'string') {
          try {
            const parsed: unknown = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              return parsed
                .map(Number)
                .filter((n) => Number.isInteger(n) && n > 0);
            }
          } catch {
            return [];
          }
        }
        return [];
      };

      const parsedRows = rows.map((row) => ({
        ...row,
        relatedTeamIds: parseTeamIds(row.relatedTeamIds),
      }));

      const filteredRows =
        filters?.teamId !== undefined
          ? parsedRows.filter((row) =>
              row.relatedTeamIds.includes(filters.teamId!),
            )
          : parsedRows;

      const allTeamIds = new Set<number>();
      for (const row of filteredRows) {
        for (const tid of row.relatedTeamIds) {
          allTeamIds.add(tid);
        }
      }

      const teamMap = new Map<
        number,
        HistoricalStoryDto['relatedTeams'][number]
      >();
      if (allTeamIds.size > 0) {
        const teamRows = await resolveDb()
          .selectFrom('teams')
          .select(['id', 'name', 'abbreviation', 'city', 'logoUrl'])
          .where('id', 'in', [...allTeamIds])
          .execute();
        for (const team of teamRows) {
          teamMap.set(team.id, {
            id: team.id,
            name: team.name,
            abbreviation: team.abbreviation,
            city: team.city,
            logoUrl: team.logoUrl ?? null,
          });
        }
      }

      return filteredRows.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category,
        era: row.era,
        league: row.league,
        year: row.year,
        summary: row.summary,
        bodyMarkdown: row.bodyMarkdown,
        relatedTeamIds: row.relatedTeamIds,
        relatedTeams: row.relatedTeamIds
          .map((tid) => teamMap.get(tid))
          .filter((t): t is NonNullable<typeof t> => t !== undefined),
        featured: row.featured,
      }));
    },

    async findStoryBySlug(slug) {
      const row = await resolveDb()
        .selectFrom('historicalStories')
        .select([
          'id',
          'slug',
          'title',
          'category',
          'era',
          'league',
          'year',
          'summary',
          'bodyMarkdown',
          'relatedTeamIds',
          'featured',
        ])
        .where('slug', '=', slug)
        .executeTakeFirst();

      if (!row) {
        return null;
      }

      const parseTeamIds = (raw: unknown): number[] => {
        if (Array.isArray(raw)) {
          return raw.map(Number).filter((n) => Number.isInteger(n) && n > 0);
        }
        if (typeof raw === 'string') {
          try {
            const parsed: unknown = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              return parsed
                .map(Number)
                .filter((n) => Number.isInteger(n) && n > 0);
            }
          } catch {
            return [];
          }
        }
        return [];
      };

      const relatedTeamIds = parseTeamIds(row.relatedTeamIds);
      const relatedTeams: HistoricalStoryDto['relatedTeams'] = [];
      if (relatedTeamIds.length > 0) {
        const teamRows = await resolveDb()
          .selectFrom('teams')
          .select(['id', 'name', 'abbreviation', 'city', 'logoUrl'])
          .where('id', 'in', relatedTeamIds)
          .execute();
        const byId = new Map(teamRows.map((t) => [t.id, t]));
        for (const tid of relatedTeamIds) {
          const team = byId.get(tid);
          if (team) {
            relatedTeams.push({
              id: team.id,
              name: team.name,
              abbreviation: team.abbreviation,
              city: team.city,
              logoUrl: team.logoUrl ?? null,
            });
          }
        }
      }

      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category,
        era: row.era,
        league: row.league,
        year: row.year,
        summary: row.summary,
        bodyMarkdown: row.bodyMarkdown,
        relatedTeamIds,
        relatedTeams,
        featured: row.featured,
      };
    },
    async findIconicSquads(
      filters: IconicSquadsFilter = {},
    ): Promise<IconicSquadDto[]> {
      let query = resolveDb()
        .selectFrom('iconicSquads as s')
        .leftJoin('teams as t', 't.id', 's.teamId')
        .select([
          's.id',
          's.slug',
          's.teamId',
          's.league',
          's.seasonLabel',
          's.year',
          's.era',
          's.nickname',
          's.teamNameAtTime',
          's.regularSeasonRecord',
          's.playoffResult',
          's.wonChampionship',
          's.coachName',
          's.startingLineup',
          's.sixthMan',
          's.legacySummary',
          's.signatureMoment',
          's.featured',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
        ])
        .orderBy('s.featured', 'desc')
        .orderBy('s.year', 'desc');

      if (filters.era) {
        query = query.where('s.era', '=', filters.era);
      }
      if (filters.league) {
        query = query.where('s.league', '=', filters.league);
      }
      if (filters.teamId) {
        query = query.where('s.teamId', '=', filters.teamId);
      }

      const rows = await query.execute();
      const playerRows = await resolveDb()
        .selectFrom('players')
        .select(['id', 'firstName', 'lastName'])
        .execute();

      const normalize = (value: string) =>
        value
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .trim()
          .toLowerCase();

      const playerIdByName = new Map(
        playerRows.map((p) => [
          normalize(`${p.firstName} ${p.lastName}`),
          p.id,
        ]),
      );

      const parseLineup = (raw: unknown): IconicSquadStarter[] => {
        if (Array.isArray(raw)) return raw as IconicSquadStarter[];
        if (typeof raw === 'string') {
          try {
            const parsed: unknown = JSON.parse(raw);
            return Array.isArray(parsed)
              ? (parsed as IconicSquadStarter[])
              : [];
          } catch {
            return [];
          }
        }
        return [];
      };

      return rows.map((row) => ({
        id: row.id,
        slug: row.slug,
        team:
          row.teamId && row.teamName && row.teamAbbreviation && row.teamCity
            ? {
                id: row.teamId,
                name: row.teamName,
                abbreviation: row.teamAbbreviation,
                city: row.teamCity,
                logoUrl: row.teamLogoUrl ?? null,
              }
            : null,
        league: row.league,
        seasonLabel: row.seasonLabel,
        year: row.year,
        era: row.era,
        nickname: row.nickname,
        teamNameAtTime: row.teamNameAtTime,
        regularSeasonRecord: row.regularSeasonRecord,
        playoffResult: row.playoffResult,
        wonChampionship: row.wonChampionship,
        coachName: row.coachName,
        startingLineup: parseLineup(row.startingLineup).map((starter) => ({
          position: starter.position,
          playerName: starter.playerName,
          playerKey: starter.playerKey ?? null,
          playerId: playerIdByName.get(normalize(starter.playerName)) ?? null,
        })),
        sixthMan: row.sixthMan ?? null,
        legacySummary: row.legacySummary,
        signatureMoment: row.signatureMoment,
        featured: row.featured,
      }));
    },
    async findFranchiseLegendsByTeamId(
      teamId: number,
    ): Promise<FranchiseLegendDto[]> {
      const rows = await resolveDb()
        .selectFrom('franchiseLegends as fl')
        .innerJoin('players as p', 'p.id', 'fl.playerId')
        .select([
          'fl.id',
          'fl.rank',
          'fl.playerId',
          'p.firstName',
          'p.lastName',
          'p.photoUrl',
          'p.position',
          'p.jerseyNumber',
          'fl.yearsWithTeam',
          'fl.statsSummary',
          'fl.achievements',
          'fl.bioSummary',
        ])
        .where('fl.teamId', '=', teamId)
        .orderBy('fl.rank', 'asc')
        .execute();

      const parseStringArray = (raw: unknown): string[] => {
        if (Array.isArray(raw)) return raw.map(String);
        if (typeof raw === 'string') {
          try {
            const parsed: unknown = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed.map(String) : [];
          } catch {
            return [];
          }
        }
        return [];
      };

      return rows.map((row) => ({
        id: row.id,
        rank: row.rank,
        playerId: row.playerId,
        firstName: row.firstName,
        lastName: row.lastName,
        photoUrl: row.photoUrl ?? null,
        position: row.position ?? null,
        jerseyNumber: row.jerseyNumber ?? null,
        yearsWithTeam: row.yearsWithTeam,
        statsSummary: row.statsSummary,
        achievements: parseStringArray(row.achievements),
        bioSummary: row.bioSummary,
      }));
    },
  };
}

export const historyRepository = createHistoryRepository();
