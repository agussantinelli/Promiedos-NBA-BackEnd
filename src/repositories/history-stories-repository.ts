import type { Kysely } from 'kysely';
import type { Database } from '../db/schema';
import type {
  DailyFactDto,
  HistoricalStoryDto,
  StoriesFilter,
} from '../types/history';

function parseTeamIds(raw: unknown): number[] {
  if (Array.isArray(raw)) {
    return raw.map(Number).filter((n) => Number.isInteger(n) && n > 0);
  }
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(Number).filter((n) => Number.isInteger(n) && n > 0);
      }
    } catch {
      return [];
    }
  }
  return [];
}

export function createHistoryStoriesRepository(
  resolveDb: () => Kysely<Database>,
) {
  return {
    async findDailyFact(
      month: number,
      day: number,
      dayOfYear: number,
    ): Promise<DailyFactDto | null> {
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

    async findStories(filters?: StoriesFilter): Promise<HistoricalStoryDto[]> {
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

    async findStoryBySlug(slug: string): Promise<HistoricalStoryDto | null> {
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
  };
}
