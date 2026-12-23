import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type { ExternalNewsItem } from '../providers/nba-provider';

export interface NewsItemDto {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  teamAbbreviations: string[];
}

export interface NewsProviderPort {
  fetchNews(limit?: number): Promise<ExternalNewsItem[]>;
}

export interface ListNewsFilters {
  team?: string;
  limit?: number;
}

const DEFAULT_NEWS_LIMIT = 20;

export class NewsService {
  private readonly provider: NewsProviderPort;
  private readonly cache: CacheStore;

  constructor(
    provider: NewsProviderPort,
    cache: CacheStore = defaultCacheStore,
  ) {
    this.provider = provider;
    this.cache = cache;
  }

  async listNews(filters: ListNewsFilters = {}): Promise<NewsItemDto[]> {
    const limit = filters.limit ?? DEFAULT_NEWS_LIMIT;
    const cacheKey = 'news:latest';
    let items = this.cache.get<NewsItemDto[]>(cacheKey);

    if (!items) {
      const raw = await this.provider.fetchNews(50);
      items = raw.map((item) => ({
        id: item.externalId,
        title: item.title,
        summary: item.summary,
        url: item.url,
        source: item.source,
        publishedAt: item.publishedAt.toISOString(),
        teamAbbreviations: item.teamAbbreviations,
      }));
      this.cache.set(cacheKey, items, CACHE_TTL_MS.NEWS);
    }

    const teamFilter = filters.team?.trim().toUpperCase();
    const filtered = teamFilter
      ? items.filter((item) => item.teamAbbreviations.includes(teamFilter))
      : items;

    return filtered.slice(0, limit);
  }
}
