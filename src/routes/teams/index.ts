import { Elysia, t } from 'elysia';
import { EspnNbaDataProvider } from '../../integrations/espn-nba-provider';
import { teamRepository } from '../../repositories/team-repository';
import {
  getTeamById,
  getTeamRecentGames,
  getTeamRoster,
  listTeams,
} from '../../services/team-service';
import { loadEnv } from '../../utils/env';

const listTeamsQuerySchema = t.Object({
  conference: t.Optional(t.Union([t.Literal('East'), t.Literal('West')])),
  division: t.Optional(t.String({ minLength: 1 })),
});

const teamIdParamsSchema = t.Object({
  id: t.String({ pattern: '^[1-9]\\d*$' }),
});

const recentGamesQuerySchema = t.Object({
  limit: t.Optional(t.String({ pattern: '^[1-9]\\d*$' })),
});

function createRosterProvider() {
  const env = loadEnv();
  if (!env.nbaRosterBaseUrl || env.nodeEnv === 'test') {
    return undefined;
  }
  return new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
    rosterBaseUrl: env.nbaRosterBaseUrl,
  });
}

export const teamsRoutes = new Elysia({ prefix: '/api/teams' })
  .get(
    '/',
    async ({ query }) => listTeams({ conference: query.conference, division: query.division }),
    { query: listTeamsQuerySchema },
  )
  .get('/:id', async ({ params }) => getTeamById(Number(params.id)), {
    params: teamIdParamsSchema,
  })
  .get(
    '/:id/recent-games',
    async ({ params, query }) => {
      const limit = query.limit ? Math.min(20, Number(query.limit)) : undefined;
      return getTeamRecentGames(Number(params.id), limit);
    },
    {
      params: teamIdParamsSchema,
      query: recentGamesQuerySchema,
    },
  )
  .get(
    '/:id/roster',
    async ({ params }) =>
      getTeamRoster(Number(params.id), teamRepository, { provider: createRosterProvider() }),
    { params: teamIdParamsSchema },
  );
