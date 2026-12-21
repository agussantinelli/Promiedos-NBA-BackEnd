import type { NodeEnv } from './env';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogContext {
  requestId?: string;
  method?: string;
  path?: string;
  statusCode?: number;
  durationMs?: number;
  [key: string]: unknown;
}

const REDACTED_KEYS = new Set([
  'password',
  'authorization',
  'cookie',
  'set-cookie',
  'databaseurl',
  'token',
  'secret',
]);

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 4) {
    return '[MaxDepth]';
  }
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    };
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, depth + 1));
  }
  if (value !== null && typeof value === 'object') {
    const clean: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      if (REDACTED_KEYS.has(key.toLowerCase())) {
        clean[key] = '[REDACTED]';
      } else {
        clean[key] = sanitizeValue(entry, depth + 1);
      }
    }
    return clean;
  }
  return value;
}

export interface Logger {
  debug(context: LogContext, message: string): void;
  info(context: LogContext, message: string): void;
  warn(context: LogContext, message: string): void;
  error(context: LogContext, message: string): void;
}

export function createLogger(
  nodeEnv: NodeEnv = 'development',
  sink: (level: LogLevel, line: string) => void = (level, line) => {
    if (level === 'error') {
      console.error(line);
    } else if (level === 'warn') {
      console.warn(line);
    } else {
      console.log(line);
    }
  },
): Logger {
  const emit = (level: LogLevel, context: LogContext, message: string): void => {
    if (nodeEnv === 'test') {
      return;
    }

    const sanitized = sanitizeValue(context) as Record<string, unknown>;
    const payload = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...sanitized,
    };

    sink(level, JSON.stringify(payload));
  };

  return {
    debug: (context, message) => emit('debug', context, message),
    info: (context, message) => emit('info', context, message),
    warn: (context, message) => emit('warn', context, message),
    error: (context, message) => emit('error', context, message),
  };
}
