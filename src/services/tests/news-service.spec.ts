import { describe, expect, it } from 'bun:test';
import { MemoryCacheStore } from '../../integrations/cache-store';
import { NewsService } from '../news-service';

describe('NewsService', () => {
  it('caches fetched news and filters by team abbreviation', async () => {
    let calls = 0;
    const cache = new MemoryCacheStore(10, () => 1_000);
    const service = new NewsService(
      {
        fetchNews: async () => {
          calls++;
          return [
            {
              externalId: 'n1',
              title: 'Celtics win',
              summary: 'Summary 1',
              url: 'https://example.com/1',
              source: 'ESPN NBA',
              publishedAt: new Date('2026-12-20T20:00:00Z'),
              teamAbbreviations: ['BOS'],
            },
            {
              externalId: 'n2',
              title: 'Spurs win',
              summary: 'Summary 2',
              url: 'https://example.com/2',
              source: 'ESPN NBA',
              publishedAt: new Date('2026-12-20T19:00:00Z'),
              teamAbbreviations: ['SAS'],
            },
          ];
        },
      },
      cache,
    );

    const all = await service.listNews();
    const spursOnly = await service.listNews({ team: 'sas' });

    expect(calls).toBe(1);
    expect(all).toHaveLength(2);
    expect(spursOnly).toHaveLength(1);
    expect(spursOnly[0]?.id).toBe('n2');
  });
});
