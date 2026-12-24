import type { Kysely } from 'kysely';
import type { Database, IconicSquadStarter } from '../db/schema';
import type {
  FranchiseLegendDto,
  FranchiseLogoEraDto,
  FranchiseRelocationDto,
  FranchiseRivalryDto,
  IconicSquadDto,
  IconicSquadsFilter,
  RetiredJerseyDto,
  TeamHallOfFameDto,
  TeamHistoryProfileDto,
} from '../types/history';

function normalizeStringArray(value: unknown): string[] {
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

function parseLineup(raw: unknown): IconicSquadStarter[] {
  if (Array.isArray(raw)) {
    return raw as IconicSquadStarter[];
  }
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as IconicSquadStarter[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function normalizePlayerName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function createHistoryFranchisesRepository(
  resolveDb: () => Kysely<Database>,
) {
  return {
    async findTeamHistoryProfile(
      teamId: number,
    ): Promise<TeamHistoryProfileDto | null> {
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

    async findTeamHallOfFame(teamId: number): Promise<TeamHallOfFameDto[]> {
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

    async findTeamRelocations(
      teamId: number,
    ): Promise<FranchiseRelocationDto[]> {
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

    async findTeamHistoricalLogos(
      teamId: number,
    ): Promise<FranchiseLogoEraDto[]> {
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

    async findTeamRetiredJerseys(teamId: number): Promise<RetiredJerseyDto[]> {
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

    async findTeamRivalries(teamId: number): Promise<FranchiseRivalryDto[]> {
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

      const [rows, playerRows] = await Promise.all([
        query.execute(),
        resolveDb()
          .selectFrom('players')
          .select(['id', 'firstName', 'lastName'])
          .execute(),
      ]);

      const playerIdByName = new Map(
        playerRows.map((p) => [
          normalizePlayerName(`${p.firstName} ${p.lastName}`),
          p.id,
        ]),
      );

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
          playerId:
            playerIdByName.get(normalizePlayerName(starter.playerName)) ?? null,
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
        achievements: normalizeStringArray(row.achievements),
        bioSummary: row.bioSummary,
      }));
    },
  };
}
