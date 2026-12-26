import { Elysia, t } from 'elysia';
import {
  getAllDefensiveSelections,
  getAllNbaSelections,
  getAllStarSelections,
  getChampions,
  getFactOfTheDay,
  getHallOfFame,
  getIconicSquads,
  getMvps,
  getPalmares,
  getStories,
  getStoryBySlug,
} from '../../services/history-service';

const championsQuerySchema = t.Object({
  league: t.Optional(
    t.Union([t.Literal('all'), t.Literal('nba'), t.Literal('aba')]),
  ),
});

const storiesQuerySchema = t.Object({
  category: t.Optional(t.String({ minLength: 1 })),
  era: t.Optional(t.String({ minLength: 1 })),
  teamId: t.Optional(t.Numeric({ minimum: 1 })),
  playerId: t.Optional(t.Numeric({ minimum: 1 })),
});

const storyParamsSchema = t.Object({
  slug: t.String({ minLength: 1 }),
});

const iconicSquadsQuerySchema = t.Object({
  era: t.Optional(t.String({ minLength: 1 })),
  league: t.Optional(t.Union([t.Literal('NBA'), t.Literal('ABA')])),
  teamId: t.Optional(t.Numeric({ minimum: 1 })),
});

export const historyRoutes = new Elysia({ prefix: '/api/history' })
  .get('/mvps', async () => getMvps())
  .get('/champions', async ({ query }) => getChampions(query.league ?? 'all'), {
    query: championsQuerySchema,
  })
  .get('/palmares', async ({ query }) => getPalmares(query.league ?? 'all'), {
    query: championsQuerySchema,
  })
  .get('/hall-of-fame', async () => getHallOfFame())
  .get('/all-star', async () => getAllStarSelections())
  .get('/all-nba', async () => getAllNbaSelections())
  .get('/all-defensive', async () => getAllDefensiveSelections())
  .get('/fact-of-the-day', async () => getFactOfTheDay())
  .get(
    '/stories',
    async ({ query }) =>
      getStories({
        category: query.category,
        era: query.era,
        teamId: query.teamId,
        playerId: query.playerId,
      }),
    { query: storiesQuerySchema },
  )
  .get('/stories/:slug', async ({ params }) => getStoryBySlug(params.slug), {
    params: storyParamsSchema,
  })
  .get(
    '/iconic-squads',
    async ({ query }) =>
      getIconicSquads({
        era: query.era,
        league: query.league,
        teamId: query.teamId,
      }),
    { query: iconicSquadsQuerySchema },
  );
