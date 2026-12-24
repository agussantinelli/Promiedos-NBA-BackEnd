import { Elysia, t } from 'elysia';
import { getDb } from '../../db';
import { EspnNbaDataProvider } from '../../providers/espn-nba-provider';
import { teamRepository } from '../../repositories/team-repository';
import { statsRepository } from '../../repositories/stats-repository';
import {
  createLiveSyncRepository,
  LiveSyncService,
} from '../../services/live-sync-service';
import {
  getTeamHallOfFame,
  getTeamHistory,
  getTeamLegends,
} from '../../services/history-service';
import {
  getGameBoxscore,
  getTeamStatsSummary,
} from '../../services/stats-service';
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

function createRecentGamesSyncHandler() {
  const provider = createRosterProvider();
  if (!provider) {
    return undefined;
  }
  const syncService = new LiveSyncService(
    provider,
    createLiveSyncRepository(getDb),
  );
  return (teamAbbreviation: string, limit: number) =>
    syncService.syncTeamRecentGames(teamAbbreviation, limit);
}

function createBoxscoreSyncHandler() {
  const env = loadEnv();
  if (!env.nbaGameSummaryUrl || env.nodeEnv === 'test') {
    return undefined;
  }
  const provider = new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
    gameSummaryUrl: env.nbaGameSummaryUrl,
  });
  return async (gameId: number) => {
    await getGameBoxscore(gameId, statsRepository, { provider });
  };
}

export const teamsRoutes = new Elysia({ prefix: '/api/teams' })
  .get(
    '/',
    async ({ query }) =>
      listTeams({ conference: query.conference, division: query.division }),
    { query: listTeamsQuerySchema },
  )
  .get('/:id', async ({ params }) => getTeamById(Number(params.id)), {
    params: teamIdParamsSchema,
  })
  .get(
    '/:id/recent-games',
    async ({ params, query }) => {
      const limit = query.limit ? Math.min(20, Number(query.limit)) : undefined;
      return getTeamRecentGames(Number(params.id), limit, teamRepository, {
        syncRecentGames: createRecentGamesSyncHandler(),
        syncMissingGameBoxscore: createBoxscoreSyncHandler(),
      });
    },
    {
      params: teamIdParamsSchema,
      query: recentGamesQuerySchema,
    },
  )
  .get(
    '/:id/games',
    async ({ params, query }) => {
      const limit = query.limit ? Math.min(100, Number(query.limit)) : 82;
      return getTeamRecentGames(Number(params.id), limit, teamRepository, {
        syncRecentGames: createRecentGamesSyncHandler(),
        syncMissingGameBoxscore: createBoxscoreSyncHandler(),
      });
    },
    {
      params: teamIdParamsSchema,
      query: recentGamesQuerySchema,
    },
  )
  .get(
    '/:id/stats',
    async ({ params }) =>
      getTeamStatsSummary(Number(params.id), statsRepository, teamRepository, {
        provider: createRosterProvider(),
      }),
    {
      params: teamIdParamsSchema,
    },
  )
  .get(
    '/:id/roster',
    async ({ params }) =>
      getTeamRoster(Number(params.id), teamRepository, {
        provider: createRosterProvider(),
      }),
    { params: teamIdParamsSchema },
  )
  .get(
    '/:id/hall-of-fame',
    async ({ params }) => getTeamHallOfFame(Number(params.id)),
    {
      params: teamIdParamsSchema,
    },
  )
  .get(
    '/:id/history',
    async ({ params }) => getTeamHistory(Number(params.id)),
    {
      params: teamIdParamsSchema,
    },
  )
  .get(
    '/:id/legends',
    async ({ params }) => getTeamLegends(Number(params.id)),
    {
      params: teamIdParamsSchema,
    },
  );
