import type { Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type { ListTeamsFilters, TeamDetailDto, TeamSummaryDto } from '../types/team';

export interface TeamRepository {
  findMany(filters: ListTeamsFilters): Promise<TeamSummaryDto[]>;
  findById(id: number): Promise<TeamDetailDto | undefined>;
}

export function createTeamRepository(database?: Kysely<Database>): TeamRepository {
  const resolveDb = () => database ?? getDb();

  return {
    async findMany(filters) {
      let query = resolveDb()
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
    },

    async findById(id) {
      return resolveDb()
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
    },
  };
}

export const teamRepository = createTeamRepository();
