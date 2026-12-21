import { describe, expect, it } from 'bun:test';
import { parseRssFeed } from '../rss-news-provider';

const SAMPLE_RSS = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <item>
      <title><![CDATA[Celtics defeat Lakers in Boston thriller]]></title>
      <link>https://espn.example.com/nba/1</link>
      <description><![CDATA[Boston Celtics held off Los Angeles Lakers late in the fourth.]]></description>
      <pubDate>Sun, 20 Dec 2026 23:00:00 GMT</pubDate>
      <guid>item-1</guid>
    </item>
    <item>
      <title>Nuggets extend home streak</title>
      <link>https://espn.example.com/nba/2</link>
      <description>Denver won again.</description>
      <pubDate>Sun, 20 Dec 2026 21:00:00 GMT</pubDate>
      <guid>item-2</guid>
    </item>
  </channel>
</rss>`;

describe('parseRssFeed', () => {
  it('parses RSS items and detects mentioned teams', () => {
    const items = parseRssFeed(SAMPLE_RSS, 'ESPN NBA', 10);

    expect(items).toHaveLength(2);
    expect(items[0]?.title).toBe('Celtics defeat Lakers in Boston thriller');
    expect(items[0]?.teamAbbreviations).toEqual(['LAL', 'BOS']);
    expect(items[1]?.teamAbbreviations).toEqual(['DEN']);
  });

  it('respects the requested limit', () => {
    const items = parseRssFeed(SAMPLE_RSS, 'ESPN NBA', 1);
    expect(items).toHaveLength(1);
  });
});
