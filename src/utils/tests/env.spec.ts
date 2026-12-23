import { describe, expect, it } from 'bun:test';
import { loadEnv } from '../env';

const VALID_DB_URL =
  'postgresql://postgres:password@localhost:5432/promiedos_nba';

describe('loadEnv', () => {
  it('loads defaults for development when optional variables are omitted', () => {
    const env = loadEnv({ DATABASE_URL: VALID_DB_URL });

    expect(env).toEqual({
      databaseUrl: VALID_DB_URL,
      port: 3000,
      host: '0.0.0.0',
      corsOrigin: '*',
      nodeEnv: 'development',
      enableLiveSync: false,
      nbaScoreboardUrl: null,
      nbaStandingsUrl: null,
      nbaNewsRssUrl: null,
      nbaRosterBaseUrl: null,
      nbaGameSummaryUrl: null,
      nbaLeadersUrl: null,
      nbaAthleteOverviewBaseUrl: null,
    });
  });

  it('throws when DATABASE_URL is missing or whitespace-only', () => {
    expect(() => loadEnv({})).toThrow(
      'Missing required environment variable: DATABASE_URL',
    );
    expect(() => loadEnv({ DATABASE_URL: '   ' })).toThrow(
      'Missing required environment variable: DATABASE_URL',
    );
  });

  it('throws when PORT is non-numeric, out of range, or non-integer', () => {
    for (const invalidPort of ['not-a-number', '0', '65536', '3000.5']) {
      expect(() =>
        loadEnv({
          DATABASE_URL: VALID_DB_URL,
          PORT: invalidPort,
        }),
      ).toThrow(`Invalid PORT environment variable: ${invalidPort}`);
    }
  });

  it('rejects wildcard or missing CORS_ORIGIN in production', () => {
    expect(() =>
      loadEnv({
        DATABASE_URL: VALID_DB_URL,
        NODE_ENV: 'production',
        CORS_ORIGIN: '*',
      }),
    ).toThrow('CORS_ORIGIN must be an explicit origin list in production');

    expect(() =>
      loadEnv({
        DATABASE_URL: VALID_DB_URL,
        NODE_ENV: 'production',
      }),
    ).toThrow('CORS_ORIGIN must be an explicit origin list in production');
  });

  it('accepts explicit CORS_ORIGIN in production', () => {
    const env = loadEnv({
      DATABASE_URL: VALID_DB_URL,
      NODE_ENV: 'production',
      CORS_ORIGIN: 'https://promiedos-nba.example.com',
      PORT: '8080',
      HOST: '127.0.0.1',
    });

    expect(env).toEqual({
      databaseUrl: VALID_DB_URL,
      port: 8080,
      host: '127.0.0.1',
      corsOrigin: 'https://promiedos-nba.example.com',
      nodeEnv: 'production',
      enableLiveSync: false,
      nbaScoreboardUrl: null,
      nbaStandingsUrl: null,
      nbaNewsRssUrl: null,
      nbaRosterBaseUrl: null,
      nbaGameSummaryUrl: null,
      nbaLeadersUrl: null,
      nbaAthleteOverviewBaseUrl: null,
    });
  });

  it('preserves test NODE_ENV and falls back to development for unknown values', () => {
    expect(
      loadEnv({ DATABASE_URL: VALID_DB_URL, NODE_ENV: 'test' }).nodeEnv,
    ).toBe('test');
    expect(
      loadEnv({ DATABASE_URL: VALID_DB_URL, NODE_ENV: 'staging' }).nodeEnv,
    ).toBe('development');
  });

  it('falls back to default host when HOST is whitespace-only', () => {
    const env = loadEnv({ DATABASE_URL: VALID_DB_URL, HOST: '   ' });

    expect(env.host).toBe('0.0.0.0');
  });
});
