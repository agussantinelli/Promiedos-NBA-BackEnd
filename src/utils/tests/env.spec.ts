import { describe, expect, it } from 'bun:test';
import { loadEnv } from '../env';

describe('loadEnv', () => {
  it('loads defaults for development when optional variables are omitted', () => {
    const env = loadEnv({
      DATABASE_URL: 'postgresql://postgres:password@localhost:5432/promiedos_nba',
    });

    expect(env).toEqual({
      databaseUrl: 'postgresql://postgres:password@localhost:5432/promiedos_nba',
      port: 3000,
      host: '0.0.0.0',
      corsOrigin: '*',
      nodeEnv: 'development',
    });
  });

  it('throws when DATABASE_URL is missing', () => {
    expect(() => loadEnv({})).toThrow('Missing required environment variable: DATABASE_URL');
  });

  it('throws when PORT is invalid', () => {
    expect(() =>
      loadEnv({
        DATABASE_URL: 'postgresql://postgres:password@localhost:5432/promiedos_nba',
        PORT: 'not-a-number',
      }),
    ).toThrow('Invalid PORT environment variable: not-a-number');
  });

  it('rejects wildcard CORS_ORIGIN in production', () => {
    expect(() =>
      loadEnv({
        DATABASE_URL: 'postgresql://postgres:password@localhost:5432/promiedos_nba',
        NODE_ENV: 'production',
        CORS_ORIGIN: '*',
      }),
    ).toThrow('CORS_ORIGIN must be an explicit origin list in production');
  });

  it('accepts explicit CORS_ORIGIN in production', () => {
    const env = loadEnv({
      DATABASE_URL: 'postgresql://postgres:password@localhost:5432/promiedos_nba',
      NODE_ENV: 'production',
      CORS_ORIGIN: 'https://promiedos-nba.example.com',
      PORT: '8080',
      HOST: '127.0.0.1',
    });

    expect(env).toEqual({
      databaseUrl: 'postgresql://postgres:password@localhost:5432/promiedos_nba',
      port: 8080,
      host: '127.0.0.1',
      corsOrigin: 'https://promiedos-nba.example.com',
      nodeEnv: 'production',
    });
  });
});
