export type NodeEnv = 'development' | 'test' | 'production';

export interface AppEnv {
  databaseUrl: string;
  port: number;
  host: string;
  corsOrigin: string;
  nodeEnv: NodeEnv;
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

export function loadEnv(source: Record<string, string | undefined> = process.env): AppEnv {
  const databaseUrl = source.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error('Missing required environment variable: DATABASE_URL');
  }

  const nodeEnv = parseNodeEnv(source.NODE_ENV);
  const corsOrigin = source.CORS_ORIGIN?.trim() ?? (nodeEnv === 'production' ? '' : '*');

  if (nodeEnv === 'production' && (!corsOrigin || corsOrigin === '*')) {
    throw new Error('CORS_ORIGIN must be an explicit origin list in production');
  }

  return {
    databaseUrl,
    port: parsePort(source.PORT),
    host: source.HOST?.trim() || '0.0.0.0',
    corsOrigin,
    nodeEnv,
  };
}
