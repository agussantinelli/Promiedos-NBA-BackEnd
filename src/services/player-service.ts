import type { Kysely } from 'kysely';
import { db } from '../db';
import type { Database } from '../db/schema';
import type { ListPlayersFilters, PaginatedPlayersDto, PlayerDto } from '../types/player';
import { NotFoundError } from '../utils/errors';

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

export async function listPlayers(
  filters: ListPlayersFilters,
  database: Kysely<Database> = db,
): Promise<PaginatedPlayersDto> {
  const offset = (filters.page - 1) * filters.limit;

  let baseQuery = database
    .selectFrom('players as p')
    .leftJoin('teams as t', 't.id', 'p.teamId');

  if (filters.teamId !== undefined) {
    baseQuery = baseQuery.where('p.teamId', '=', filters.teamId);
  }

  const trimmedSearch = filters.search?.trim();
  if (trimmedSearch) {
    const pattern = `%${trimmedSearch}%`;
    baseQuery = baseQuery.where((eb) =>
      eb.or([eb('p.firstName', 'ilike', pattern), eb('p.lastName', 'ilike', pattern)]),
    );
  }

  const countRow = await baseQuery
    .select((eb) => eb.fn.count<string>('p.id').as('total'))
    .executeTakeFirst();

  const total = Number(countRow?.total ?? 0);
  const totalPages = total === 0 ? 0 : Math.ceil(total / filters.limit);

  const rows = await baseQuery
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
    ])
    .orderBy('p.lastName', 'asc')
    .orderBy('p.firstName', 'asc')
    .limit(filters.limit)
    .offset(offset)
    .execute();

  return {
    items: rows.map(mapPlayerRow),
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages,
    },
  };
}

export async function getPlayerById(
  id: number,
  database: Kysely<Database> = db,
): Promise<PlayerDto> {
  const row = await database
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
    ])
    .where('p.id', '=', id)
    .executeTakeFirst();

  if (!row) {
    throw new NotFoundError(`Player with id ${id} not found`);
  }

  return mapPlayerRow(row);
}
