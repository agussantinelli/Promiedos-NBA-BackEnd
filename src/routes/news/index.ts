import { Elysia, t } from 'elysia';
import { EspnNbaDataProvider } from '../../integrations/espn-nba-provider';
import { RssNewsProvider } from '../../integrations/rss-news-provider';
import { NewsService } from '../../services/news-service';
import { loadEnv } from '../../utils/env';

const newsQuerySchema = t.Object({
  team: t.Optional(t.String({ minLength: 2, maxLength: 5 })),
  limit: t.Optional(t.String({ pattern: '^[1-9]\\d*$' })),
});

export function createNewsRoutes(newsService?: NewsService) {
  const resolveService = () => {
    if (newsService) {
      return newsService;
    }
    const env = loadEnv();
    const provider = new EspnNbaDataProvider({
      scoreboardUrl: env.nbaScoreboardUrl,
      standingsUrl: env.nbaStandingsUrl,
      newsProvider: new RssNewsProvider(env.nbaNewsRssUrl),
    });
    return new NewsService(provider);
  };

  return new Elysia({ prefix: '/api/news' }).get(
    '/',
    async ({ query }) =>
      resolveService().listNews({
        team: query.team,
        limit: query.limit ? Math.min(50, Number(query.limit)) : undefined,
      }),
    { query: newsQuerySchema },
  );
}

export const newsRoutes = createNewsRoutes();
