import { sql, type Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database, PlayerEra } from '../db/schema';
import type {
  ListPlayersFilters,
  PlayerDto,
  PlayerSeasonTeamStatsDto,
  PlayerTenureDto,
} from '../types/player';
import {
  computePercentage,
  computePerGameAverage,
  computeStocks,
} from '../utils/stats-math';

export interface PlayerRepository {
  findPaginated(
    filters: ListPlayersFilters,
  ): Promise<{ items: PlayerDto[]; total: number }>;
  findById(id: number): Promise<PlayerDto | undefined>;
  findTenuresByPlayerId?(playerId: number): Promise<PlayerTenureDto[]>;
  findSeasonStatsByPlayerId?(
    playerId: number,
  ): Promise<PlayerSeasonTeamStatsDto[]>;
}

interface JoinedPlayerRow {
  id: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
  birthDate?: string | null;
  height?: string | null;
  birthPlace?: string | null;
  nationality?: string | null;
  weight?: string | null;
  wingspan?: string | null;
  draftYear?: number | null;
  draftRound?: number | null;
  draftPick?: number | null;
  draftTeam?: string | null;
  college?: string | null;
  experienceYears?: number | null;
  shoots?: string | null;
  isActive?: boolean;
  era?: PlayerEra;
  teamId: number | null;
  teamName: string | null;
  teamAbbreviation: string | null;
  teamCity: string | null;
  teamLogoUrl: string | null;
}

function mapPlayerRow(row: JoinedPlayerRow): PlayerDto {
  const team =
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
      : null;

  return {
    id: row.id,
    firstName: row.firstName,
    lastName: row.lastName,
    position: row.position,
    jerseyNumber: row.jerseyNumber,
    photoUrl: row.photoUrl,
    ...(row.birthDate !== undefined && { birthDate: row.birthDate }),
    ...(row.height !== undefined && { height: row.height }),
    ...(row.birthPlace !== undefined && { birthPlace: row.birthPlace }),
    ...(row.nationality !== undefined && { nationality: row.nationality }),
    ...(row.weight !== undefined && { weight: row.weight }),
    ...(row.wingspan !== undefined && { wingspan: row.wingspan }),
    ...(row.draftYear !== undefined && { draftYear: row.draftYear }),
    ...(row.draftRound !== undefined && { draftRound: row.draftRound }),
    ...(row.draftPick !== undefined && { draftPick: row.draftPick }),
    ...(row.draftTeam !== undefined && { draftTeam: row.draftTeam }),
    ...(row.college !== undefined && { college: row.college }),
    ...(row.experienceYears !== undefined && {
      experienceYears: row.experienceYears,
    }),
    ...(row.shoots !== undefined && { shoots: row.shoots }),
    ...(row.isActive !== undefined && { isActive: row.isActive }),
    ...(row.era !== undefined && { era: row.era }),
    team,
  };
}

export function createPlayerRepository(
  database?: Kysely<Database>,
): PlayerRepository {
  const resolveDb = () => database ?? getDb();

  return {
    async findPaginated(filters) {
      const offset = (filters.page - 1) * filters.limit;

      let baseQuery = resolveDb()
        .selectFrom('players as p')
        .leftJoin('teams as t', 't.id', 'p.teamId');

      if (filters.teamId !== undefined) {
        baseQuery = baseQuery.where('p.teamId', '=', filters.teamId);
      }

      const trimmedSearch = filters.search?.trim();
      if (trimmedSearch) {
        const pattern = `%${trimmedSearch}%`;
        baseQuery = baseQuery.where((eb) =>
          eb.or([
            eb('p.firstName', 'ilike', pattern),
            eb('p.lastName', 'ilike', pattern),
          ]),
        );
      }

      const countRow = await baseQuery
        .select((eb) => eb.fn.count<string>('p.id').as('total'))
        .executeTakeFirst();

      const total = Number(countRow?.total ?? 0);

      const rows = await baseQuery
        .leftJoin('playerStats as ps', 'ps.playerId', 'p.id')
        .select([
          'p.id',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.jerseyNumber',
          'p.photoUrl',
          't.id as teamId',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
        ])
        .groupBy([
          'p.id',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.jerseyNumber',
          'p.photoUrl',
          't.id',
          't.name',
          't.abbreviation',
          't.city',
          't.logoUrl',
        ])
        .orderBy(sql`COALESCE(SUM(ps.points), 0)`, 'desc')
        .orderBy('p.lastName', 'asc')
        .orderBy('p.firstName', 'asc')
        .limit(filters.limit)
        .offset(offset)
        .execute();

      return {
        items: rows.map(mapPlayerRow),
        total,
      };
    },

    async findById(id) {
      const row = await resolveDb()
        .selectFrom('players as p')
        .leftJoin('teams as t', 't.id', 'p.teamId')
        .select([
          'p.id',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.jerseyNumber',
          'p.photoUrl',
          'p.birthDate',
          'p.height',
          'p.birthPlace',
          'p.nationality',
          'p.weight',
          'p.wingspan',
          'p.draftYear',
          'p.draftRound',
          'p.draftPick',
          'p.draftTeam',
          'p.college',
          'p.experienceYears',
          'p.shoots',
          'p.isActive',
          'p.era',
          't.id as teamId',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
        ])
        .where('p.id', '=', id)
        .executeTakeFirst();

      return row ? mapPlayerRow(row) : undefined;
    },

    async findTenuresByPlayerId(playerId) {
      const rows = await resolveDb()
        .selectFrom('playerTeamTenures as pt')
        .innerJoin('teams as t', 't.id', 'pt.teamId')
        .select([
          'pt.teamId',
          'pt.jerseyNumber',
          'pt.joinedAt',
          'pt.leftAt',
          'pt.isActive',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
        ])
        .where('pt.playerId', '=', playerId)
        .orderBy('pt.joinedAt', 'desc')
        .execute();

      return rows.map((row) => ({
        teamId: row.teamId,
        team: {
          id: row.teamId,
          name: row.teamName,
          abbreviation: row.teamAbbreviation,
          city: row.teamCity,
          logoUrl: row.teamLogoUrl ?? null,
        },
        jerseyNumber: row.jerseyNumber,
        joinedAt:
          row.joinedAt instanceof Date
            ? row.joinedAt.toISOString()
            : String(row.joinedAt),
        leftAt:
          row.leftAt instanceof Date
            ? row.leftAt.toISOString()
            : row.leftAt
              ? String(row.leftAt)
              : null,
        isCurrent: row.isActive,
      }));
    },

    async findSeasonStatsByPlayerId(playerId) {
      const rows = await resolveDb()
        .selectFrom('playerStats as ps')
        .innerJoin('games as g', 'g.id', 'ps.gameId')
        .leftJoin('seasons as s', 's.id', 'g.seasonId')
        .leftJoin('teams as t', 't.id', 'ps.teamId')
        .select([
          sql<string>`COALESCE(s.label, '2026-27')`.as('seasonLabel'),
          't.id as teamId',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
          sql<number>`COUNT(*)::int`.as('gamesPlayed'),
          sql<number>`COALESCE(SUM(ps.points), 0)::int`.as('totalPoints'),
          sql<number>`COALESCE(SUM(ps.rebounds), 0)::int`.as('totalRebounds'),
          sql<number>`COALESCE(SUM(ps.assists), 0)::int`.as('totalAssists'),
          sql<number>`COALESCE(SUM(ps.steals), 0)::int`.as('totalSteals'),
          sql<number>`COALESCE(SUM(ps.blocks), 0)::int`.as('totalBlocks'),
          sql<number>`COALESCE(SUM(ps.fg_made), 0)::int`.as('totalFgMade'),
          sql<number>`COALESCE(SUM(ps.fg_attempted), 0)::int`.as(
            'totalFgAttempted',
          ),
          sql<number>`COALESCE(SUM(ps.fg3_made), 0)::int`.as('totalFg3Made'),
          sql<number>`COALESCE(SUM(ps.fg3_attempted), 0)::int`.as(
            'totalFg3Attempted',
          ),
        ])
        .where('ps.playerId', '=', playerId)
        .where('g.status', '=', 'final')
        .where('ps.minutes', '>', 0)
        .groupBy([
          sql`COALESCE(s.label, '2026-27')`,
          't.id',
          't.name',
          't.abbreviation',
          't.city',
          't.logoUrl',
        ])
        .orderBy(sql`COALESCE(s.label, '2026-27')`, 'desc')
        .execute();

      return rows.map((row) => {
        const gp = Number(row.gamesPlayed);
        const totalSteals = Number(row.totalSteals);
        const totalBlocks = Number(row.totalBlocks);
        return {
          seasonLabel: row.seasonLabel,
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
          gamesPlayed: gp,
          ppg: computePerGameAverage(Number(row.totalPoints), gp),
          rpg: computePerGameAverage(Number(row.totalRebounds), gp),
          apg: computePerGameAverage(Number(row.totalAssists), gp),
          spg: computePerGameAverage(totalSteals, gp),
          bpg: computePerGameAverage(totalBlocks, gp),
          stocks: computePerGameAverage(
            computeStocks(totalSteals, totalBlocks),
            gp,
          ),
          fgPct: computePercentage(
            Number(row.totalFgMade),
            Number(row.totalFgAttempted),
          ),
          fg3Pct: computePercentage(
            Number(row.totalFg3Made),
            Number(row.totalFg3Attempted),
          ),
        };
      });
    },
  };
}

export const playerRepository = createPlayerRepository();
