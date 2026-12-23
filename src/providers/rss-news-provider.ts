import { fetchExternalText, type HttpClientOptions } from './http-client';
import type { ExternalNewsItem } from './nba-provider';

const TEAM_KEYWORD_MAP: Record<string, string> = {
  lakers: 'LAL',
  celtics: 'BOS',
  hawks: 'ATL',
  nets: 'BKN',
  hornets: 'CHA',
  bulls: 'CHI',
  cavaliers: 'CLE',
  cavs: 'CLE',
  mavericks: 'DAL',
  mavs: 'DAL',
  nuggets: 'DEN',
  pistons: 'DET',
  warriors: 'GSW',
  rockets: 'HOU',
  pacers: 'IND',
  clippers: 'LAC',
  grizzlies: 'MEM',
  heat: 'MIA',
  bucks: 'MIL',
  timberwolves: 'MIN',
  wolves: 'MIN',
  pelicans: 'NOP',
  knicks: 'NYK',
  thunder: 'OKC',
  magic: 'ORL',
  sixers: 'PHI',
  '76ers': 'PHI',
  suns: 'PHX',
  blazers: 'POR',
  kings: 'SAC',
  spurs: 'SAS',
  raptors: 'TOR',
  jazz: 'UTA',
  wizards: 'WAS',
};

function decodeXmlEntities(input: string): string {
  return input
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const match = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i').exec(
    block,
  );
  return match ? decodeXmlEntities(match[1]) : '';
}

function detectTeams(text: string): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();
  for (const [keyword, abbr] of Object.entries(TEAM_KEYWORD_MAP)) {
    if (lower.includes(keyword)) {
      found.add(abbr);
    }
  }
  return [...found];
}

export function parseRssFeed(
  xml: string,
  sourceLabel: string,
  limit = 20,
): ExternalNewsItem[] {
  const items: ExternalNewsItem[] = [];
  const itemRegex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  let match: RegExpExecArray | null;

  while ((match = itemRegex.exec(xml)) !== null && items.length < limit) {
    const block = match[1];
    const title = extractTag(block, 'title');
    const url = extractTag(block, 'link');

    if (!title || !url) {
      continue;
    }

    const rawSummary = extractTag(block, 'description');
    const summary = rawSummary.toLowerCase() === 'null' ? '' : rawSummary;
    const guid = extractTag(block, 'guid') || url;
    const pubDateRaw = extractTag(block, 'pubDate');
    const publishedAt =
      pubDateRaw && Number.isFinite(Date.parse(pubDateRaw))
        ? new Date(pubDateRaw)
        : new Date();

    items.push({
      externalId: guid,
      title,
      summary,
      url,
      source: sourceLabel,
      publishedAt,
      teamAbbreviations: detectTeams(`${title} ${summary}`),
    });
  }

  return items;
}

export class RssNewsProvider {
  private readonly feedUrl: string | null;
  private readonly sourceLabel: string;
  private readonly httpOptions?: HttpClientOptions;

  constructor(
    feedUrl: string | null,
    sourceLabel = 'ESPN NBA',
    httpOptions?: HttpClientOptions,
  ) {
    this.feedUrl = feedUrl;
    this.sourceLabel = sourceLabel;
    this.httpOptions = httpOptions;
  }

  async fetchNews(limit = 20): Promise<ExternalNewsItem[]> {
    if (!this.feedUrl) {
      return [];
    }
    const xml = await fetchExternalText(this.feedUrl, this.httpOptions);
    return parseRssFeed(xml, this.sourceLabel, limit);
  }
}
