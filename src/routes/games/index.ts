import { Elysia, t } from 'elysia';
import { getDb } from '../../db';
import { EspnNbaDataProvider } from '../../providers/espn-nba-provider';
import { gameRepository } from '../../repositories/game-repository';
import { statsRepository } from '../../repositories/stats-repository';
import {
  getGameById,
  getGameTeamRecords,
  listGamesByDate,
  listLiveGames,
  listTodayGames,
} from '../../services/game-service';
import {
  createLiveSyncRepository,
  LiveSyncService,
} from '../../services/live-sync-service';
import { getGameBoxscore } from '../../services/stats-service';
import { loadEnv } from '../../utils/env';

const byDateQuerySchema = t.Object({
  date: t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' }),
});

const gameIdParamsSchema = t.Object({
  id: t.String({ pattern: '^[1-9]\\d*$' }),
});

function createSyncDateHandler():
  ((dateStr: string) => Promise<number>) | undefined {
  const env = loadEnv();
  if (!env.nbaScoreboardUrl || env.nodeEnv === 'test') {
    return undefined;
  }
  const provider = new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
  });
  const syncService = new LiveSyncService(
    provider,
    createLiveSyncRepository(getDb),
  );
  return (dateStr: string) => syncService.syncDate(dateStr);
}

function createBoxscoreProvider() {
  const env = loadEnv();
  if (!env.nbaGameSummaryUrl || env.nodeEnv === 'test') {
    return undefined;
  }
  return new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
    gameSummaryUrl: env.nbaGameSummaryUrl,
  });
}

export const gamesRoutes = new Elysia({ prefix: '/api/games' })
  .get('/today', async () =>
    listTodayGames(new Date(), gameRepository, {
      syncDate: createSyncDateHandler(),
    }),
  )
  .get('/live', async () => listLiveGames())
  .get(
    '/by-date',
    async ({ query }) =>
      listGamesByDate(query.date, gameRepository, {
        syncDate: createSyncDateHandler(),
      }),
    { query: byDateQuerySchema },
  )
  .get(
    '/:id',
    async ({ params }) => {
      const gameId = Number(params.id);
      const provider = createBoxscoreProvider();
      const [game, boxscore, meta] = await Promise.all([
        getGameById(gameId),
        getGameBoxscore(gameId, statsRepository, { provider }),
        statsRepository.findGameBoxscoreMeta(gameId),
      ]);
      const records = await getGameTeamRecords(game, meta?.externalId ?? null, {
        provider,
      });
      return {
        ...game,
        ...records,
        boxscore,
      };
    },
    { params: gameIdParamsSchema },
  );
