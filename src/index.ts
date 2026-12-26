import { createApp } from './app';
import { getDb, getPgClient } from './db';
import { EspnNbaDataProvider } from './providers/espn-nba-provider';
import { RssNewsProvider } from './providers/rss-news-provider';
import {
  createLiveSyncRepository,
  LiveSyncService,
} from './services/live-sync-service';
import { loadEnv } from './utils/env';
import { createLogger } from './utils/logger';

const env = loadEnv();
const logger = createLogger(env.nodeEnv);
const app = createApp(env).listen({ port: env.port, hostname: env.host });

logger.info(
  { host: app.server?.hostname, port: app.server?.port, nodeEnv: env.nodeEnv },
  'Promiedos-NBA BackEnd started',
);

let syncTimer: ReturnType<typeof setInterval> | null = null;

if (env.enableLiveSync) {
  const provider = new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
    gameSummaryUrl: env.nbaGameSummaryUrl,
    newsProvider: new RssNewsProvider(env.nbaNewsRssUrl),
  });
  const syncService = new LiveSyncService(
    provider,
    createLiveSyncRepository(getDb),
  );

  const runSync = async () => {
    try {
      const result = await syncService.syncToday();
      logger.info({ ...result }, 'Live sync completed');
    } catch (error) {
      logger.error({ err: error }, 'Live sync failed');
    }
  };

  void runSync();
  syncTimer = setInterval(() => {
    void runSync();
  }, 30_000);
}

async function shutdown(): Promise<void> {
  if (syncTimer) {
    clearInterval(syncTimer);
  }
  await app.stop();
  await getPgClient().end();
  process.exit(0);
}

process.on('SIGINT', () => {
  void shutdown();
});

process.on('SIGTERM', () => {
  void shutdown();
});
