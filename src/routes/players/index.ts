import { Elysia, t } from 'elysia';
import { getPlayerById, listPlayers } from '../../services/player-service';

const positiveIntString = t.String({ pattern: '^[1-9]\\d*$' });

const listPlayersQuerySchema = t.Object({
  teamId: t.Optional(positiveIntString),
  search: t.Optional(t.String({ minLength: 1 })),
  page: t.Optional(positiveIntString),
  limit: t.Optional(positiveIntString),
});

const playerIdParamsSchema = t.Object({
  id: positiveIntString,
});

export const playersRoutes = new Elysia({ prefix: '/api/players' })
  .get(
    '/',
    async ({ query }) =>
      listPlayers({
        teamId: query.teamId ? Number(query.teamId) : undefined,
        search: query.search,
        page: query.page ? Number(query.page) : 1,
        limit: query.limit ? Math.min(100, Number(query.limit)) : 25,
      }),
    { query: listPlayersQuerySchema },
  )
  .get('/:id', async ({ params }) => getPlayerById(Number(params.id)), {
    params: playerIdParamsSchema,
  });
