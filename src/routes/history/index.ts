import { Elysia, t } from 'elysia';
import {
  getAllDefensiveSelections,
  getAllNbaSelections,
  getAllStarSelections,
  getChampions,
  getFactOfTheDay,
  getHallOfFame,
  getMvps,
  getPalmares,
} from '../../services/history-service';

const championsQuerySchema = t.Object({
  league: t.Optional(
    t.Union([t.Literal('all'), t.Literal('nba'), t.Literal('aba')]),
  ),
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
  .get('/fact-of-the-day', async () => getFactOfTheDay());
