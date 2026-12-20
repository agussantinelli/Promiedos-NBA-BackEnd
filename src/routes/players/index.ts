import { Elysia, t } from 'elysia';
import { getPlayerById, listPlayers } from '../../services/player-service';

const listPlayersQuerySchema = t.Object({
  teamId: t.Optional(t.Numeric({ minimum: 1 })),
  search: t.Optional(t.String({ minLength: 1 })),
  page: t.Optional(t.Numeric({ minimum: 1 })),
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100 })),
});

const playerIdParamsSchema = t.Object({
  id: t.Numeric({ minimum: 1 }),
});

export const playersRoutes = new Elysia({ prefix: '/api/players' })
  .get(
    '/',
    async ({ query }) =>
      listPlayers({
        teamId: query.teamId,
        search: query.search,
        page: query.page ?? 1,
        limit: query.limit ?? 25,
      }),
    { query: listPlayersQuerySchema },
  )
  .get('/:id', async ({ params }) => getPlayerById(params.id), {
    params: playerIdParamsSchema,
  });
