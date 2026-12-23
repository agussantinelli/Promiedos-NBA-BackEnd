import { t } from 'elysia';
import { Value } from '@sinclair/typebox/value';
import type { Conference, GameStatus } from '../db/schema';
import { fetchExternalJson, type HttpClientOptions } from './http-client';
import type {
  ExternalBroadcaster,
  ExternalGameSnapshot,
  ExternalNewsItem,
  ExternalTeamStanding,
  NbaDataProvider,
} from './nba-provider';

const CdnPeriodSchema = t.Object({
  period: t.Number(),
  score: t.Number(),
});

const CdnTeamSchema = t.Object({
  teamTricode: t.String({ minLength: 2 }),
  score: t.Optional(t.Union([t.Number(), t.Null()])),
  periods: t.Optional(t.Array(CdnPeriodSchema)),
});

const CdnBroadcasterSchema = t.Object({
  broadcasterDisplay: t.String({ minLength: 1 }),
  broadcasterScope: t.Optional(t.String()),
});

const CdnScoreboardSchema = t.Object({
  scoreboard: t.Object({
    gameDate: t.String(),
    games: t.Array(
      t.Object({
        gameId: t.String({ minLength: 1 }),
        gameStatus: t.Number(),
        period: t.Optional(t.Union([t.Number(), t.Null()])),
        gameClock: t.Optional(t.Union([t.String(), t.Null()])),
        gameTimeUTC: t.String(),
        homeTeam: CdnTeamSchema,
        awayTeam: CdnTeamSchema,
        broadcasters: t.Optional(
          t.Object({
            nationalTvBroadcasters: t.Optional(t.Array(CdnBroadcasterSchema)),
            homeTvBroadcasters: t.Optional(t.Array(CdnBroadcasterSchema)),
            awayTvBroadcasters: t.Optional(t.Array(CdnBroadcasterSchema)),
          }),
        ),
      }),
    ),
  }),
});

const CdnStandingsSchema = t.Object({
  standings: t.Array(
    t.Object({
      teamTricode: t.String({ minLength: 2 }),
      conference: t.String(),
      wins: t.Number(),
      losses: t.Number(),
      homeWins: t.Optional(t.Number()),
      homeLosses: t.Optional(t.Number()),
      roadWins: t.Optional(t.Number()),
      roadLosses: t.Optional(t.Number()),
      isNbaCupWinner: t.Optional(t.Boolean()),
    }),
  ),
});

export interface CdnNbaProviderConfig {
  scoreboardUrl: string | null;
  standingsUrl: string | null;
  httpOptions?: HttpClientOptions;
  newsProvider?: { fetchNews(limit?: number): Promise<ExternalNewsItem[]> };
}

function mapGameStatus(statusCode: number): GameStatus {
  if (statusCode === 2) {
    return 'live';
  }
  if (statusCode === 3) {
    return 'final';
  }
  return 'scheduled';
}

function normalizeConference(value: string): Conference {
  return value.toLowerCase().startsWith('east') ? 'East' : 'West';
}

function mapBroadcasters(broadcasters?: {
  nationalTvBroadcasters?: Array<{ broadcasterDisplay: string }>;
  homeTvBroadcasters?: Array<{ broadcasterDisplay: string }>;
  awayTvBroadcasters?: Array<{ broadcasterDisplay: string }>;
}): ExternalBroadcaster[] {
  if (!broadcasters) {
    return [];
  }

  const result: ExternalBroadcaster[] = [];
  for (const item of broadcasters.nationalTvBroadcasters ?? []) {
    result.push({ name: item.broadcasterDisplay, scope: 'national' });
  }
  for (const item of broadcasters.homeTvBroadcasters ?? []) {
    result.push({ name: item.broadcasterDisplay, scope: 'local' });
  }
  for (const item of broadcasters.awayTvBroadcasters ?? []) {
    result.push({ name: item.broadcasterDisplay, scope: 'local' });
  }
  return result;
}

export class CdnNbaDataProvider implements NbaDataProvider {
  readonly name = 'cdn-nba';
  private readonly config: CdnNbaProviderConfig;

  constructor(config: CdnNbaProviderConfig) {
    this.config = config;
  }

  async fetchScoreboardByDate(
    _dateStr: string,
  ): Promise<ExternalGameSnapshot[]> {
    if (!this.config.scoreboardUrl) {
      return [];
    }

    const payload = await fetchExternalJson<unknown>(
      this.config.scoreboardUrl,
      {
        ...this.config.httpOptions,
        headers: {
          'User-Agent': 'Mozilla/5.0',
          Referer: 'https://www.nba.com/',
          Origin: 'https://www.nba.com',
          ...this.config.httpOptions?.headers,
        },
      },
    );

    if (!Value.Check(CdnScoreboardSchema, payload)) {
      throw new Error('Malformed scoreboard payload from external provider');
    }

    return payload.scoreboard.games.map((game) => {
      const status = mapGameStatus(game.gameStatus);
      const homePeriods = game.homeTeam.periods?.map((p) => p.score) ?? [];
      const awayPeriods = game.awayTeam.periods?.map((p) => p.score) ?? [];

      return {
        externalId: game.gameId,
        homeTeamAbbreviation: game.homeTeam.teamTricode.toUpperCase(),
        awayTeamAbbreviation: game.awayTeam.teamTricode.toUpperCase(),
        status,
        period: status === 'scheduled' ? null : (game.period ?? null),
        clock: status === 'live' ? (game.gameClock ?? null) : null,
        homeScore: status === 'scheduled' ? null : (game.homeTeam.score ?? 0),
        awayScore: status === 'scheduled' ? null : (game.awayTeam.score ?? 0),
        quarterScores:
          homePeriods.length > 0 && awayPeriods.length > 0
            ? { home: homePeriods, away: awayPeriods }
            : null,
        scheduledAt: new Date(game.gameTimeUTC),
        broadcasters: mapBroadcasters(game.broadcasters),
      };
    });
  }

  async fetchStandings(): Promise<ExternalTeamStanding[]> {
    if (!this.config.standingsUrl) {
      return [];
    }

    const payload = await fetchExternalJson<unknown>(this.config.standingsUrl, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Referer: 'https://www.nba.com/',
        Origin: 'https://www.nba.com',
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(CdnStandingsSchema, payload)) {
      throw new Error('Malformed standings payload from external provider');
    }

    return payload.standings.map((entry) => ({
      teamAbbreviation: entry.teamTricode.toUpperCase(),
      conference: normalizeConference(entry.conference),
      wins: entry.wins,
      losses: entry.losses,
      homeWins: entry.homeWins ?? 0,
      homeLosses: entry.homeLosses ?? 0,
      awayWins: entry.roadWins ?? 0,
      awayLosses: entry.roadLosses ?? 0,
      isNbaCupWinner: entry.isNbaCupWinner ?? false,
    }));
  }

  async fetchNews(limit = 20): Promise<ExternalNewsItem[]> {
    if (!this.config.newsProvider) {
      return [];
    }
    return this.config.newsProvider.fetchNews(limit);
  }
}
