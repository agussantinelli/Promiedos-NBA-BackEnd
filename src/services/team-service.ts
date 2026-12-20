import type { Kysely } from 'kysely';
import { db } from '../db';
import type { Database } from '../db/schema';
import type { ListTeamsFilters, TeamDetailDto, TeamSummaryDto } from '../types/team';
import { NotFoundError } from '../utils/errors';

export async function listTeams(
  filters: ListTeamsFilters = {},
  database: Kysely<Database> = db,
): Promise<TeamSummaryDto[]> {
  let query = database
    .selectFrom('teams')
    .select([
      'id',
      'name',
      'abbreviation',
      'city',
      'conference',
      'division',
      'logoUrl',
      'primaryColor',
      'secondaryColor',
      'championships',
    ]);

  if (filters.conference) {
    query = query.where('conference', '=', filters.conference);
  }

  if (filters.division) {
    query = query.where('division', '=', filters.division);
  }

  return query.orderBy('city', 'asc').orderBy('name', 'asc').execute();
}

export async function getTeamById(
  id: number,
  database: Kysely<Database> = db,
): Promise<TeamDetailDto> {
  const team = await database
    .selectFrom('teams')
    .select([
      'id',
      'name',
      'abbreviation',
      'city',
      'conference',
      'division',
      'foundedYear',
      'arena',
      'arenaImageUrl',
      'logoUrl',
      'primaryColor',
      'secondaryColor',
      'championships',
    ])
    .where('id', '=', id)
    .executeTakeFirst();

  if (!team) {
    throw new NotFoundError(`Team with id ${id} not found`);
  }

  return team;
}
