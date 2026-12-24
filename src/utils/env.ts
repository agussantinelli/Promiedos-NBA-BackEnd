export type NodeEnv = 'development' | 'test' | 'production';

export interface AppEnv {
  databaseUrl: string;
  port: number;
  host: string;
  corsOrigin: string;
  nodeEnv: NodeEnv;
  enableLiveSync: boolean;
  rateLimitMax: number;
  rateLimitWindowMs: number;
  sentryDsn: string | null;
  nbaScoreboardUrl: string | null;
  nbaStandingsUrl: string | null;
  nbaNewsRssUrl: string | null;
  nbaRosterBaseUrl: string | null;
  nbaGameSummaryUrl: string | null;
  nbaLeadersUrl: string | null;
  nbaAthleteOverviewBaseUrl: string | null;
}

function parseNodeEnv(value: string | undefined): NodeEnv {
  if (value === 'production' || value === 'test') {
    return value;
  }
  return 'development';
}

function parsePort(value: string | undefined): number {
  if (!value) {
    return 3000;
  }
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid PORT environment variable: ${value}`);
  }
  return parsed;
}

function parsePositiveInt(
  value: string | undefined,
  defaultValue: number,
  name: string,
): number {
  if (!value?.trim()) {
    return defaultValue;
  }
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new Error(`Invalid ${name} environment variable: ${value}`);
  }
  return parsed;
}

function parseOptionalUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function validateProductionCorsOrigin(corsOrigin: string): void {
  if (!corsOrigin || corsOrigin === '*') {
    throw new Error(
      'CORS_ORIGIN must be an explicit origin list in production',
    );
  }

  const origins = corsOrigin
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (origins.length === 0) {
    throw new Error(
      'CORS_ORIGIN must be an explicit origin list in production',
    );
  }

  for (const origin of origins) {
    if (origin === '*') {
      throw new Error(
        'CORS_ORIGIN must be an explicit origin list in production',
      );
    }
    let parsed: URL;
    try {
      parsed = new URL(origin);
    } catch {
      throw new Error(`Invalid CORS_ORIGIN entry in production: ${origin}`);
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error(`Invalid CORS_ORIGIN entry in production: ${origin}`);
    }
  }
}

export function loadEnv(
  source: Record<string, string | undefined> = process.env,
): AppEnv {
  const databaseUrl = source.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error('Missing required environment variable: DATABASE_URL');
  }

  const nodeEnv = parseNodeEnv(source.NODE_ENV);
  const corsOrigin =
    source.CORS_ORIGIN?.trim() ?? (nodeEnv === 'production' ? '' : '*');

  if (nodeEnv === 'production') {
    validateProductionCorsOrigin(corsOrigin);
  }

  return {
    databaseUrl,
    port: parsePort(source.PORT),
    host: source.HOST?.trim() || '0.0.0.0',
    corsOrigin,
    nodeEnv,
    enableLiveSync: source.ENABLE_LIVE_SYNC?.trim().toLowerCase() === 'true',
    rateLimitMax: parsePositiveInt(
      source.RATE_LIMIT_MAX,
      nodeEnv === 'production' ? 120 : 1000,
      'RATE_LIMIT_MAX',
    ),
    rateLimitWindowMs: parsePositiveInt(
      source.RATE_LIMIT_WINDOW_MS,
      60_000,
      'RATE_LIMIT_WINDOW_MS',
    ),
    sentryDsn: parseOptionalUrl(source.SENTRY_DSN),
    nbaScoreboardUrl: parseOptionalUrl(source.NBA_SCOREBOARD_URL),
    nbaStandingsUrl: parseOptionalUrl(source.NBA_STANDINGS_URL),
    nbaNewsRssUrl: parseOptionalUrl(source.NBA_NEWS_RSS_URL),
    nbaRosterBaseUrl: parseOptionalUrl(source.NBA_ROSTER_BASE_URL),
    nbaGameSummaryUrl: parseOptionalUrl(source.NBA_GAME_SUMMARY_URL),
    nbaLeadersUrl: parseOptionalUrl(source.NBA_LEADERS_URL),
    nbaAthleteOverviewBaseUrl: parseOptionalUrl(
      source.NBA_ATHLETE_OVERVIEW_BASE_URL,
    ),
  };
}
