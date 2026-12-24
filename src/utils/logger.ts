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
  'sentrydsn',
  'dsn',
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

function extractLocation(stack?: string): string | null {
  if (!stack) {
    return null;
  }
  const lines = stack.split('\n').slice(1);
  const appLine =
    lines.find((line) => line.includes('src\\') || line.includes('src/')) ??
    lines[0];
  return appLine ? appLine.trim().replace(/^at\s+/, '') : null;
}

function formatReadable(
  level: LogLevel,
  message: string,
  context: Record<string, unknown>,
): string {
  const time = new Date().toISOString().slice(11, 19);
  const metaParts: string[] = [];
  if (context.method && context.path) {
    metaParts.push(`${String(context.method)} ${String(context.path)}`);
  }
  if (context.statusCode !== undefined) {
    metaParts.push(String(context.statusCode));
  }
  if (context.durationMs !== undefined) {
    metaParts.push(`${String(context.durationMs)}ms`);
  }
  if (context.requestId) {
    metaParts.push(`req=${String(context.requestId).slice(0, 8)}`);
  }

  const header = `[${time}] ${level.toUpperCase()} ${message}${metaParts.length > 0 ? ` (${metaParts.join(' · ')})` : ''}`;
  const errObj = context.err as
    { name?: string; message?: string; stack?: string } | undefined;
  if (!errObj) {
    return header;
  }

  const location = extractLocation(errObj.stack);
  const lines = [
    header,
    `  -> ${errObj.name ?? 'Error'}: ${errObj.message ?? 'Unknown error'}`,
  ];
  if (location) {
    lines.push(`  -> Ubicación: ${location}`);
  }
  return lines.join('\n');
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
  const emit = (
    level: LogLevel,
    context: LogContext,
    message: string,
  ): void => {
    if (nodeEnv === 'test') {
      return;
    }

    const sanitized = sanitizeValue(context) as Record<string, unknown>;
    if (nodeEnv === 'production') {
      const payload = {
        timestamp: new Date().toISOString(),
        level,
        message,
        ...sanitized,
      };
      sink(level, JSON.stringify(payload));
      return;
    }

    sink(level, formatReadable(level, message, sanitized));
  };

  return {
    debug: (context, message) => emit('debug', context, message),
    info: (context, message) => emit('info', context, message),
    warn: (context, message) => emit('warn', context, message),
    error: (context, message) => emit('error', context, message),
  };
}
