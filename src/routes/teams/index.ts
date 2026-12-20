import { Elysia, t } from 'elysia';
import { getTeamById, listTeams } from '../../services/team-service';

const listTeamsQuerySchema = t.Object({
  conference: t.Optional(t.Union([t.Literal('East'), t.Literal('West')])),
  division: t.Optional(t.String({ minLength: 1 })),
});

const teamIdParamsSchema = t.Object({
  id: t.Numeric({ minimum: 1 }),
});

export const teamsRoutes = new Elysia({ prefix: '/api/teams' })
  .get(
    '/',
    async ({ query }) => listTeams({ conference: query.conference, division: query.division }),
    { query: listTeamsQuerySchema },
  )
  .get('/:id', async ({ params }) => getTeamById(params.id), {
    params: teamIdParamsSchema,
  });
