import { t } from 'elysia';
import { Value } from '@sinclair/typebox/value';
import type { Conference, GameStatus } from '../db/schema';
import { computeStocks, parseMadeAttempted, parseMinutesString, roundStat } from '../utils/stats-math';
import { fetchExternalJson, type HttpClientOptions } from './http-client';
import type {
  ExternalBoxscorePlayerStat,
  ExternalBroadcaster,
  ExternalGameBoxscore,
  ExternalGameSnapshot,
  ExternalLeagueLeader,
  ExternalNewsItem,
  ExternalRosterPlayer,
  ExternalTeamRoster,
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

const EspnCompetitorSchema = t.Object({
  homeAway: t.Union([t.Literal('home'), t.Literal('away')]),
  team: t.Object({
    abbreviation: t.String({ minLength: 2 }),
  }),
  score: t.Optional(t.String()),
  linescores: t.Optional(
    t.Array(
      t.Object({
        value: t.Number(),
      }),
    ),
  ),
});

const EspnScoreboardSchema = t.Object({
  events: t.Array(
    t.Object({
      id: t.String({ minLength: 1 }),
      date: t.String(),
      competitions: t.Array(
        t.Object({
          status: t.Object({
            period: t.Optional(t.Number()),
            displayClock: t.Optional(t.String()),
            type: t.Object({
              state: t.String(),
            }),
          }),
          competitors: t.Array(EspnCompetitorSchema),
          broadcasts: t.Optional(
            t.Array(
              t.Object({
                market: t.Optional(t.String()),
                names: t.Optional(t.Array(t.String())),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
});

const EspnScheduleSchema = t.Object({
  events: t.Array(
    t.Object({
      id: t.String({ minLength: 1 }),
      date: t.String(),
      competitions: t.Array(
        t.Object({
          status: t.Object({
            period: t.Optional(t.Number()),
            type: t.Object({
              state: t.String(),
              completed: t.Optional(t.Boolean()),
            }),
          }),
          competitors: t.Array(
            t.Object({
              homeAway: t.Union([t.Literal('home'), t.Literal('away')]),
              team: t.Object({
                abbreviation: t.String({ minLength: 2 }),
              }),
              score: t.Optional(
                t.Union([
                  t.String(),
                  t.Object({
                    value: t.Number(),
                  }),
                ]),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
});

const EspnStandingsSchema = t.Object({
  children: t.Array(
    t.Object({
      name: t.String(),
      standings: t.Object({
        entries: t.Array(
          t.Object({
            team: t.Object({
              abbreviation: t.String({ minLength: 2 }),
            }),
            stats: t.Array(
              t.Object({
                name: t.String(),
                value: t.Optional(t.Number()),
                displayValue: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      }),
    }),
  ),
});

const EspnRosterSchema = t.Object({
  coach: t.Optional(
    t.Array(
      t.Object({
        firstName: t.Optional(t.String()),
        lastName: t.Optional(t.String()),
      }),
    ),
  ),
  athletes: t.Array(
    t.Object({
      id: t.String({ minLength: 1 }),
      firstName: t.Optional(t.String()),
      lastName: t.Optional(t.String()),
      fullName: t.Optional(t.String()),
      jersey: t.Optional(t.String()),
      displayHeight: t.Optional(t.String()),
      dateOfBirth: t.Optional(t.String()),
      position: t.Optional(
        t.Object({
          abbreviation: t.Optional(t.String()),
        }),
      ),
      headshot: t.Optional(
        t.Object({
          href: t.Optional(t.String()),
        }),
      ),
    }),
  ),
});

const EspnSummarySchema = t.Object({
  boxscore: t.Optional(
    t.Object({
      players: t.Optional(
        t.Array(
          t.Object({
            team: t.Object({
              abbreviation: t.String({ minLength: 2 }),
            }),
            statistics: t.Array(
              t.Object({
                keys: t.Array(t.String()),
                athletes: t.Array(
                  t.Object({
                    starter: t.Optional(t.Boolean()),
                    didNotPlay: t.Optional(t.Boolean()),
                    athlete: t.Object({
                      id: t.String({ minLength: 1 }),
                      displayName: t.Optional(t.String()),
                      shortName: t.Optional(t.String()),
                      jersey: t.Optional(t.String()),
                      position: t.Optional(
                        t.Object({
                          abbreviation: t.Optional(t.String()),
                        }),
                      ),
                      headshot: t.Optional(
                        t.Object({
                          href: t.Optional(t.String()),
                        }),
                      ),
                    }),
                    stats: t.Array(t.String()),
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
});

const EspnLeadersSchema = t.Object({
  leaders: t.Object({
    categories: t.Array(
      t.Object({
        name: t.String(),
        leaders: t.Array(
          t.Object({
            value: t.Number(),
            athlete: t.Object({
              id: t.String({ minLength: 1 }),
              displayName: t.Optional(t.String()),
              position: t.Optional(
                t.Object({
                  abbreviation: t.Optional(t.String()),
                }),
              ),
              headshot: t.Optional(
                t.Object({
                  href: t.Optional(t.String()),
                }),
              ),
            }),
            team: t.Object({
              abbreviation: t.String({ minLength: 2 }),
            }),
          }),
        ),
      }),
    ),
  }),
});

export interface EspnNbaProviderConfig {
  scoreboardUrl: string | null;
  standingsUrl?: string | null;
  rosterBaseUrl?: string | null;
  gameSummaryUrl?: string | null;
  leadersUrl?: string | null;
  httpOptions?: HttpClientOptions;
  newsProvider?: { fetchNews(limit?: number): Promise<ExternalNewsItem[]> };
}

const ESPN_ABBR_MAP: Record<string, string> = {
  GS: 'GSW',
  NO: 'NOP',
  NY: 'NYK',
  SA: 'SAS',
  UTAH: 'UTA',
  WSH: 'WAS',
};

function normalizeAbbr(raw: string): string {
  const upper = raw.toUpperCase();
  return ESPN_ABBR_MAP[upper] ?? upper;
}

function mapEspnState(state: string): GameStatus {
  if (state === 'in') {
    return 'live';
  }
  if (state === 'post') {
    return 'final';
  }
  return 'scheduled';
}

function mapArgentinaBroadcaster(rawName: string): ExternalBroadcaster | null {
  const lower = rawName.trim().toLowerCase();
  if (!lower) {
    return null;
  }
  if (lower.includes('league pass')) {
    return { name: 'NBA League Pass', scope: 'streaming' };
  }
  if (lower.includes('espn') || lower === 'abc' || lower.includes('disney')) {
    return { name: 'ESPN / Disney+', scope: 'national' };
  }
  if (lower.includes('prime video') || lower.includes('amazon')) {
    return { name: 'Prime Video', scope: 'streaming' };
  }
  if (lower === 'tnt' || lower.includes('tnt ') || lower.includes('trutv') || lower === 'max') {
    return { name: 'TNT / Max', scope: 'national' };
  }
  return null;
}

function mapBroadcasters(
  broadcasts?: Array<{ market?: string; names?: string[] }>,
): ExternalBroadcaster[] {
  if (!broadcasts) {
    return [];
  }
  const seen = new Set<string>();
  const result: ExternalBroadcaster[] = [];
  for (const item of broadcasts) {
    for (const name of item.names ?? []) {
      const mapped = mapArgentinaBroadcaster(name);
      if (!mapped || seen.has(mapped.name)) {
        continue;
      }
      seen.add(mapped.name);
      result.push(mapped);
    }
  }
  if (result.length === 0 && broadcasts.length > 0) {
    result.push({ name: 'NBA League Pass', scope: 'streaming' });
  }
  return result;
}

function parseSplitRecord(displayValue?: string): { wins: number; losses: number } {
  if (!displayValue) {
    return { wins: 0, losses: 0 };
  }
  const [w, l] = displayValue.split('-').map(Number);
  return {
    wins: Number.isFinite(w) ? w : 0,
    losses: Number.isFinite(l) ? l : 0,
  };
}

function formatFeetInchesToMeters(raw?: string): string | null {
  if (!raw) {
    return null;
  }
  const match = /(\d+)'\s*(\d+)"?/.exec(raw);
  if (!match) {
    return raw;
  }
  const feet = Number(match[1]);
  const inches = Number(match[2]);
  const meters = (feet * 12 + inches) * 0.0254;
  return `${meters.toFixed(2)} m`;
}

function splitFullName(fullName?: string): { firstName: string; lastName: string } {
  const parts = (fullName ?? '').trim().split(/\s+/);
  const firstName = parts[0] ?? '';
  const lastName = parts.slice(1).join(' ');
  return { firstName, lastName };
}

export class EspnNbaDataProvider implements NbaDataProvider {
  readonly name = 'espn-nba';
  private readonly config: EspnNbaProviderConfig;

  constructor(config: EspnNbaProviderConfig) {
    this.config = config;
  }

  async fetchScoreboardByDate(dateStr: string): Promise<ExternalGameSnapshot[]> {
    if (!this.config.scoreboardUrl) {
      return [];
    }

    const compactDate = dateStr.replaceAll('-', '');
    const separator = this.config.scoreboardUrl.includes('?') ? '&' : '?';
    const url = `${this.config.scoreboardUrl}${separator}dates=${compactDate}`;

    const payload = await fetchExternalJson<unknown>(url, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(EspnScoreboardSchema, payload)) {
      throw new Error('Malformed ESPN scoreboard payload');
    }

    const games: ExternalGameSnapshot[] = [];
    for (const event of payload.events) {
      const comp = event.competitions[0];
      if (!comp) {
        continue;
      }
      const home = comp.competitors.find((c) => c.homeAway === 'home');
      const away = comp.competitors.find((c) => c.homeAway === 'away');
      if (!home || !away) {
        continue;
      }

      const status = mapEspnState(comp.status.type.state);
      const homePeriods = home.linescores?.map((l) => l.value) ?? [];
      const awayPeriods = away.linescores?.map((l) => l.value) ?? [];

      games.push({
        externalId: event.id,
        homeTeamAbbreviation: normalizeAbbr(home.team.abbreviation),
        awayTeamAbbreviation: normalizeAbbr(away.team.abbreviation),
        status,
        period: status === 'scheduled' ? null : (comp.status.period ?? null),
        clock: status === 'live' ? (comp.status.displayClock ?? null) : null,
        homeScore: status === 'scheduled' ? null : Number(home.score ?? 0),
        awayScore: status === 'scheduled' ? null : Number(away.score ?? 0),
        quarterScores:
          homePeriods.length > 0 && awayPeriods.length > 0
            ? { home: homePeriods, away: awayPeriods }
            : null,
        scheduledAt: new Date(event.date),
        broadcasters: mapBroadcasters(comp.broadcasts),
      });
    }

    return games;
  }

  async fetchStandings(): Promise<ExternalTeamStanding[]> {
    if (!this.config.standingsUrl) {
      return [];
    }

    const payload = await fetchExternalJson<unknown>(this.config.standingsUrl, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(EspnStandingsSchema, payload)) {
      throw new Error('Malformed ESPN standings payload');
    }

    const result: ExternalTeamStanding[] = [];
    for (const conf of payload.children) {
      const conference: Conference = conf.name.toLowerCase().includes('east') ? 'East' : 'West';

      for (const entry of conf.standings.entries) {
        const statByName = new Map(entry.stats.map((s) => [s.name, s]));
        const wins = Math.trunc(statByName.get('wins')?.value ?? 0);
        const losses = Math.trunc(statByName.get('losses')?.value ?? 0);
        const home = parseSplitRecord(statByName.get('Home')?.displayValue);
        const away = parseSplitRecord(statByName.get('Road')?.displayValue);
        const lastTen = statByName.get('Last Ten Games')?.displayValue ?? '0-0';
        const streak = statByName.get('streak')?.displayValue ?? '—';

        result.push({
          teamAbbreviation: normalizeAbbr(entry.team.abbreviation),
          conference,
          wins,
          losses,
          homeWins: home.wins,
          homeLosses: home.losses,
          awayWins: away.wins,
          awayLosses: away.losses,
          lastTen,
          streak,
          isNbaCupWinner: false,
        });
      }
    }

    return result;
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

    const upper = teamAbbreviation.toUpperCase();
    const slug = ESPN_REVERSE_ABBR_MAP[upper] ?? upper.toLowerCase();
    const base = this.config.rosterBaseUrl.replace(/\/+$/, '');
    const url = `${base}/${slug}/roster`;

    const payload = await fetchExternalJson<unknown>(url, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(EspnRosterSchema, payload)) {
      throw new Error('Malformed ESPN roster payload');
    }

    const firstCoach = payload.coach?.[0];
    const headCoach =
      firstCoach?.firstName || firstCoach?.lastName
        ? `${firstCoach.firstName ?? ''} ${firstCoach.lastName ?? ''}`.trim()
        : null;

    const players: ExternalRosterPlayer[] = payload.athletes.map((athlete) => {
      const fallbackName = splitFullName(athlete.fullName);
      const firstName = athlete.firstName?.trim() || fallbackName.firstName;
      const lastName = athlete.lastName?.trim() || fallbackName.lastName;
      const jerseyParsed = athlete.jersey ? Number(athlete.jersey) : NaN;

      return {
        externalId: athlete.id,
        firstName,
        lastName,
        position: athlete.position?.abbreviation ?? null,
        jerseyNumber: Number.isInteger(jerseyParsed) ? jerseyParsed : null,
        birthDate: athlete.dateOfBirth ? athlete.dateOfBirth.slice(0, 10) : null,
        height: formatFeetInchesToMeters(athlete.displayHeight),
        photoUrl: athlete.headshot?.href ?? null,
      };
    });

    return { headCoach, players };
  }

  async fetchTeamRecentGames(
    teamAbbreviation: string,
    limit = 10,
  ): Promise<ExternalGameSnapshot[]> {
    if (!this.config.rosterBaseUrl) {
      return [];
    }

    const upper = teamAbbreviation.toUpperCase();
    const slug = ESPN_REVERSE_ABBR_MAP[upper] ?? upper.toLowerCase();
    const base = this.config.rosterBaseUrl.replace(/\/+$/, '');
    const url = `${base}/${slug}/schedule`;

    const payload = await fetchExternalJson<unknown>(url, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(EspnScheduleSchema, payload)) {
      throw new Error('Malformed ESPN schedule payload');
    }

    const completed: ExternalGameSnapshot[] = [];
    for (const event of payload.events) {
      const comp = event.competitions[0];
      if (!comp) {
        continue;
      }
      const isFinal = comp.status.type.completed === true || mapEspnState(comp.status.type.state) === 'final';
      if (!isFinal) {
        continue;
      }
      const home = comp.competitors.find((c) => c.homeAway === 'home');
      const away = comp.competitors.find((c) => c.homeAway === 'away');
      if (!home || !away || home.score === undefined || away.score === undefined) {
        continue;
      }
      const homeScore = typeof home.score === 'string' ? Number(home.score) : home.score.value;
      const awayScore = typeof away.score === 'string' ? Number(away.score) : away.score.value;
      if (!Number.isFinite(homeScore) || !Number.isFinite(awayScore)) {
        continue;
      }

      completed.push({
        externalId: event.id,
        homeTeamAbbreviation: normalizeAbbr(home.team.abbreviation),
        awayTeamAbbreviation: normalizeAbbr(away.team.abbreviation),
        status: 'final',
        period: comp.status.period ?? 4,
        clock: null,
        homeScore,
        awayScore,
        quarterScores: null,
        scheduledAt: new Date(event.date),
        broadcasters: [],
      });
    }

    return completed
      .sort((a, b) => b.scheduledAt.getTime() - a.scheduledAt.getTime())
      .slice(0, limit);
  }

  async fetchGameBoxscore(externalGameId: string): Promise<ExternalGameBoxscore | null> {
    if (!this.config.gameSummaryUrl) {
      return null;
    }

    const separator = this.config.gameSummaryUrl.includes('?') ? '&' : '?';
    const url = `${this.config.gameSummaryUrl}${separator}event=${encodeURIComponent(externalGameId)}`;

    const payload = await fetchExternalJson<unknown>(url, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(EspnSummarySchema, payload)) {
      throw new Error('Malformed ESPN game summary payload');
    }

    const rawTeams = payload.boxscore?.players ?? [];
    if (rawTeams.length === 0) {
      return null;
    }

    const teams = rawTeams.map((teamEntry) => {
      const statBlock = teamEntry.statistics[0];
      const keys = statBlock?.keys ?? [];
      const keyIndex = new Map(keys.map((key, idx) => [key, idx]));

      const players: ExternalBoxscorePlayerStat[] = [];
      for (const item of statBlock?.athletes ?? []) {
        if (item.didNotPlay || item.stats.length === 0) {
          continue;
        }
        const readStat = (key: string) => {
          const idx = keyIndex.get(key);
          return idx !== undefined ? item.stats[idx] : undefined;
        };
        const toInt = (key: string) => {
          const parsed = Number(readStat(key));
          return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
        };

        const fg = parseMadeAttempted(readStat('fieldGoalsMade-fieldGoalsAttempted'));
        const fg3 = parseMadeAttempted(readStat('threePointFieldGoalsMade-threePointFieldGoalsAttempted'));
        const ft = parseMadeAttempted(readStat('freeThrowsMade-freeThrowsAttempted'));
        const { firstName, lastName } = splitFullName(item.athlete.displayName ?? item.athlete.shortName);
        const jerseyParsed = item.athlete.jersey ? Number(item.athlete.jersey) : NaN;

        players.push({
          externalId: item.athlete.id,
          firstName,
          lastName,
          position: item.athlete.position?.abbreviation ?? null,
          jerseyNumber: Number.isInteger(jerseyParsed) ? jerseyParsed : null,
          photoUrl: item.athlete.headshot?.href ?? null,
          started: Boolean(item.starter),
          minutes: parseMinutesString(readStat('minutes')),
          points: toInt('points'),
          rebounds: toInt('rebounds'),
          assists: toInt('assists'),
          steals: toInt('steals'),
          blocks: toInt('blocks'),
          turnovers: toInt('turnovers'),
          fgMade: fg.made,
          fgAttempted: fg.attempted,
          fg3Made: fg3.made,
          fg3Attempted: fg3.attempted,
          ftMade: ft.made,
          ftAttempted: ft.attempted,
          plusMinus: toInt('plusMinus'),
        });
      }

      return {
        teamAbbreviation: normalizeAbbr(teamEntry.team.abbreviation),
        players,
      };
    });

    return { teams };
  }

  async fetchLeagueLeaders(): Promise<ExternalLeagueLeader[]> {
    if (!this.config.leadersUrl) {
      return [];
    }

    const payload = await fetchExternalJson<unknown>(this.config.leadersUrl, {
      ...this.config.httpOptions,
      headers: {
        'User-Agent': BROWSER_USER_AGENT,
        ...this.config.httpOptions?.headers,
      },
    });

    if (!Value.Check(EspnLeadersSchema, payload)) {
      throw new Error('Malformed ESPN leaders payload');
    }

    const categoryMap: Record<string, 'ppg' | 'rpg' | 'apg' | 'spg' | 'bpg'> = {
      pointsPerGame: 'ppg',
      reboundsPerGame: 'rpg',
      assistsPerGame: 'apg',
      stealsPerGame: 'spg',
      blocksPerGame: 'bpg',
    };

    const byAthlete = new Map<string, ExternalLeagueLeader>();

    for (const category of payload.leaders.categories) {
      const statField = categoryMap[category.name];
      if (!statField) {
        continue;
      }

      for (const item of category.leaders) {
        let entry = byAthlete.get(item.athlete.id);
        if (!entry) {
          const { firstName, lastName } = splitFullName(item.athlete.displayName);
          entry = {
            externalId: item.athlete.id,
            firstName,
            lastName,
            position: item.athlete.position?.abbreviation ?? null,
            photoUrl: item.athlete.headshot?.href ?? null,
            teamAbbreviation: normalizeAbbr(item.team.abbreviation),
            ppg: 0,
            rpg: 0,
            apg: 0,
            spg: 0,
            bpg: 0,
            stocks: 0,
          };
          byAthlete.set(item.athlete.id, entry);
        }

        entry[statField] = roundStat(item.value);
        entry.stocks = roundStat(computeStocks(entry.spg, entry.bpg));
      }
    }

    return Array.from(byAthlete.values());
  }
}
