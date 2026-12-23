import { sql, type Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type { ListPlayersFilters, PlayerDto } from '../types/player';

export interface PlayerRepository {
  findPaginated(
    filters: ListPlayersFilters,
  ): Promise<{ items: PlayerDto[]; total: number }>;
  findById(id: number): Promise<PlayerDto | undefined>;
}

interface JoinedPlayerRow {
  id: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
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
  };
}

export const playerRepository = createPlayerRepository();
