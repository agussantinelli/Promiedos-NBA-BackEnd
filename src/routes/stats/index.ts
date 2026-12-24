import { Elysia, t } from 'elysia';
import { EspnNbaDataProvider } from '../../providers/espn-nba-provider';
import { statsRepository } from '../../repositories/stats-repository';
import {
  formatMvpTrackerCsv,
  getMvpTracker,
  getStatsLeaders,
} from '../../services/stats-service';
import { loadEnv } from '../../utils/env';

const leadersQuerySchema = t.Object({
  metric: t.Optional(
    t.Union([
      t.Literal('ppg'),
      t.Literal('apg'),
      t.Literal('rpg'),
      t.Literal('bpg'),
      t.Literal('spg'),
      t.Literal('stocks'),
      t.Literal('fgPct'),
      t.Literal('fg3Pct'),
    ]),
  ),
  limit: t.Optional(t.String({ pattern: '^[1-9]\\d*$' })),
});

const mvpTrackerQuerySchema = t.Object({
  limit: t.Optional(t.String({ pattern: '^[1-9]\\d*$' })),
  format: t.Optional(t.Union([t.Literal('json'), t.Literal('csv')])),
});

function createLeadersProvider() {
  const env = loadEnv();
  if (!env.nbaLeadersUrl || env.nodeEnv === 'test') {
    return undefined;
  }
  return new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
    leadersUrl: env.nbaLeadersUrl,
  });
}

export const statsRoutes = new Elysia({ prefix: '/api/stats' })
  .get(
    '/leaders',
    async ({ query }) => {
      const metric = query.metric ?? 'ppg';
      const limit = query.limit ? Math.min(50, Number(query.limit)) : 20;
      return getStatsLeaders(metric, limit, statsRepository, {
        provider: createLeadersProvider(),
      });
    },
    { query: leadersQuerySchema },
  )
  .get(
    '/mvp-tracker',
    async ({ query, set }) => {
      const limit = query.limit ? Math.min(30, Number(query.limit)) : 10;
      const tracker = await getMvpTracker(limit, statsRepository, {
        provider: createLeadersProvider(),
      });

      if (query.format === 'csv') {
        set.headers['content-type'] = 'text/csv; charset=utf-8';
        set.headers['content-disposition'] =
          'attachment; filename="mvp-tracker.csv"';
        return formatMvpTrackerCsv(tracker);
      }

      return tracker;
    },
    { query: mvpTrackerQuerySchema },
  );
