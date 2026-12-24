import { Elysia, t } from 'elysia';
import { EspnNbaDataProvider } from '../../providers/espn-nba-provider';
import { playerRepository } from '../../repositories/player-repository';
import { statsRepository } from '../../repositories/stats-repository';
import { getPlayerHistory } from '../../services/history-service';
import {
  getPlayerAwards,
  getPlayerById,
  getPlayerTrajectory,
  listPlayers,
} from '../../services/player-service';
import { getPlayerStats } from '../../services/stats-service';
import { loadEnv } from '../../utils/env';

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

function createPlayerStatsProvider() {
  const env = loadEnv();
  if (!env.nbaAthleteOverviewBaseUrl || env.nodeEnv === 'test') {
    return undefined;
  }
  return new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
    athleteOverviewBaseUrl: env.nbaAthleteOverviewBaseUrl,
  });
}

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
  })
  .get(
    '/:id/stats',
    async ({ params }) =>
      getPlayerStats(Number(params.id), statsRepository, playerRepository, {
        provider: createPlayerStatsProvider(),
      }),
    {
      params: playerIdParamsSchema,
    },
  )
  .get(
    '/:id/history',
    async ({ params }) => getPlayerHistory(Number(params.id)),
    {
      params: playerIdParamsSchema,
    },
  )
  .get(
    '/:id/awards',
    async ({ params }) => getPlayerAwards(Number(params.id)),
    {
      params: playerIdParamsSchema,
    },
  )
  .get(
    '/:id/trajectory',
    async ({ params }) => getPlayerTrajectory(Number(params.id)),
    {
      params: playerIdParamsSchema,
    },
  );
