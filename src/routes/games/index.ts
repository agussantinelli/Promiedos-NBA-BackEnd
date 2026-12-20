import { Elysia, t } from 'elysia';
import { getGameById, listGamesByDate, listTodayGames } from '../../services/game-service';

const byDateQuerySchema = t.Object({
  date: t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' }),
});

const gameIdParamsSchema = t.Object({
  id: t.Numeric({ minimum: 1 }),
});

export const gamesRoutes = new Elysia({ prefix: '/api/games' })
  .get('/today', async () => listTodayGames())
  .get('/by-date', async ({ query }) => listGamesByDate(query.date), {
    query: byDateQuerySchema,
  })
  .get('/:id', async ({ params }) => getGameById(params.id), {
    params: gameIdParamsSchema,
  });
