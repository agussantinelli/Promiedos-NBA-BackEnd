import { Value } from '@sinclair/typebox/value';
import type { TSchema, Static } from 'elysia';
import { fetchExternalJson, type HttpClientOptions } from './http-client';
import {
  mapAthleteOverviewPayload,
  mapGameBoxscorePayload,
  mapGameRecordsPayload,
  mapLeadersPayload,
  mapRosterPayload,
  mapSchedulePayload,
  mapScoreboardPayload,
  mapStandingsPayload,
  mapTeamStatsPayload,
} from './espn-mappers';
import {
  EspnAthleteOverviewSchema,
  EspnGameRecordsSchema,
  EspnLeadersSchema,
  EspnRosterSchema,
  EspnScheduleSchema,
  EspnScoreboardSchema,
  EspnStandingsSchema,
  EspnSummarySchema,
  EspnTeamStatsSchema,
} from './espn-schemas';
import type {
  ExternalGameBoxscore,
  ExternalGameSnapshot,
  ExternalGameTeamRecords,
  ExternalLeagueLeader,
  ExternalNewsItem,
  ExternalPlayerSeasonStats,
  ExternalTeamRoster,
  ExternalTeamSeasonStats,
  ExternalTeamStanding,
  NbaDataProvider,
} from './nba-provider';

const BROWSER_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const ESPN_REVERSE_ABBR_MAP: Record<string, string> = {
  GSW: 'gs',
  NOP: 'no',
  NYK: 'ny',
  SAS: 'sa',
  UTA: 'utah',
  WAS: 'wsh',
};

export interface EspnNbaProviderConfig {
  scoreboardUrl: string | null;
  standingsUrl?: string | null;
  rosterBaseUrl?: string | null;
  gameSummaryUrl?: string | null;
  leadersUrl?: string | null;
  athleteOverviewBaseUrl?: string | null;
  httpOptions?: HttpClientOptions;
  newsProvider?: { fetchNews(limit?: number): Promise<ExternalNewsItem[]> };
}

export class EspnNbaDataProvider implements NbaDataProvider {
  readonly name = 'espn-nba';
  private readonly config: EspnNbaProviderConfig;

  constructor(config: EspnNbaProviderConfig) {
    this.config = config;
  }

  private async fetchValidated<TSchemaType extends TSchema>(
    url: string,
    schema: TSchemaType,
    payloadName: string,
  ): Promise<Static<TSchemaType>> {
    const payload = await fetchExternalJson<unknown>(url, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });
    if (!Value.Check(schema, payload)) {
      throw new Error(`Malformed ESPN ${payloadName} payload`);
    }
    return payload;
  }

  private buildTeamEndpointUrl(teamAbbreviation: string, path: string): string {
    const upper = teamAbbreviation.toUpperCase();
    const slug = ESPN_REVERSE_ABBR_MAP[upper] ?? upper.toLowerCase();
    const base = (this.config.rosterBaseUrl ?? '').replace(/\/+$/, '');
    return `${base}/${slug}/${path}`;
  }

  async fetchScoreboardByDate(
    dateStr: string,
  ): Promise<ExternalGameSnapshot[]> {
    if (!this.config.scoreboardUrl) {
      return [];
    }
    const compactDate = dateStr.replaceAll('-', '');
    const separator = this.config.scoreboardUrl.includes('?') ? '&' : '?';
    const url = `${this.config.scoreboardUrl}${separator}dates=${compactDate}`;
    const payload = await this.fetchValidated(
      url,
      EspnScoreboardSchema,
      'scoreboard',
    );
    return mapScoreboardPayload(payload);
  }

  async fetchStandings(): Promise<ExternalTeamStanding[]> {
    if (!this.config.standingsUrl) {
      return [];
    }
    const payload = await this.fetchValidated(
      this.config.standingsUrl,
      EspnStandingsSchema,
      'standings',
    );
    return mapStandingsPayload(payload);
  }

  async fetchNews(limit = 20): Promise<ExternalNewsItem[]> {
    if (!this.config.newsProvider) {
      return [];
    }
    return this.config.newsProvider.fetchNews(limit);
  }

  async fetchTeamRoster(teamAbbreviation: string): Promise<ExternalTeamRoster> {
    if (!this.config.rosterBaseUrl) {
      return { headCoach: null, players: [] };
    }
    const url = this.buildTeamEndpointUrl(teamAbbreviation, 'roster');
    const payload = await this.fetchValidated(url, EspnRosterSchema, 'roster');
    return mapRosterPayload(payload);
  }

  async fetchTeamRecentGames(
    teamAbbreviation: string,
    limit = 10,
  ): Promise<ExternalGameSnapshot[]> {
    if (!this.config.rosterBaseUrl) {
      return [];
    }
    const url = this.buildTeamEndpointUrl(teamAbbreviation, 'schedule');
    const payload = await this.fetchValidated(
      url,
      EspnScheduleSchema,
      'schedule',
    );
    return mapSchedulePayload(payload, limit);
  }

  async fetchGameBoxscore(
    externalGameId: string,
  ): Promise<ExternalGameBoxscore | null> {
    if (!this.config.gameSummaryUrl) {
      return null;
    }
    const separator = this.config.gameSummaryUrl.includes('?') ? '&' : '?';
    const url = `${this.config.gameSummaryUrl}${separator}event=${encodeURIComponent(externalGameId)}`;
    const payload = await this.fetchValidated(
      url,
      EspnSummarySchema,
      'game summary',
    );
    return mapGameBoxscorePayload(payload);
  }

  async fetchLeagueLeaders(): Promise<ExternalLeagueLeader[]> {
    if (!this.config.leadersUrl) {
      return [];
    }
    const payload = await this.fetchValidated(
      this.config.leadersUrl,
      EspnLeadersSchema,
      'leaders',
    );
    return mapLeadersPayload(payload);
  }

  async fetchPlayerSeasonStats(
    externalPlayerId: string,
  ): Promise<ExternalPlayerSeasonStats | null> {
    if (!this.config.athleteOverviewBaseUrl) {
      return null;
    }
    const base = this.config.athleteOverviewBaseUrl.replace(/\/+$/, '');
    const url = `${base}/${encodeURIComponent(externalPlayerId)}/overview`;
    const payload = await this.fetchValidated(
      url,
      EspnAthleteOverviewSchema,
      'athlete overview',
    );
    return mapAthleteOverviewPayload(payload);
  }

  async fetchTeamSeasonStats(
    teamAbbreviation: string,
  ): Promise<ExternalTeamSeasonStats | null> {
    if (!this.config.rosterBaseUrl) {
      return null;
    }
    const url = this.buildTeamEndpointUrl(teamAbbreviation, 'statistics');
    const payload = await this.fetchValidated(
      url,
      EspnTeamStatsSchema,
      'team statistics',
    );
    return mapTeamStatsPayload(payload);
  }

  async fetchGameTeamRecords(
    externalGameId: string,
  ): Promise<ExternalGameTeamRecords | null> {
    if (!this.config.gameSummaryUrl) {
      return null;
    }
    const separator = this.config.gameSummaryUrl.includes('?') ? '&' : '?';
    const url = `${this.config.gameSummaryUrl}${separator}event=${encodeURIComponent(externalGameId)}`;
    const payload = await this.fetchValidated(
      url,
      EspnGameRecordsSchema,
      'game records',
    );
    return mapGameRecordsPayload(payload);
  }
}
