import { describe, expect, it } from 'bun:test';
import { createLogger, type LogLevel } from '../logger';

describe('logger', () => {
  it('emits structured JSON logs with redaction in production', () => {
    const lines: Array<{ level: LogLevel; line: string }> = [];
    const logger = createLogger('production', (level, line) => {
      lines.push({ level, line });
    });

    logger.error(
      {
        requestId: 'req-123',
        method: 'GET',
        path: '/api/teams/2',
        authorization: 'Bearer secret-token',
        err: new Error('Database timeout'),
      },
      'Unhandled API error',
    );

    expect(lines).toHaveLength(1);
    const parsed = JSON.parse(lines[0]?.line ?? '{}') as Record<
      string,
      unknown
    >;
    expect(parsed.level).toBe('error');
    expect(parsed.authorization).toBe('[REDACTED]');
    expect((parsed.err as { message: string }).message).toBe(
      'Database timeout',
    );
  });

  it('formats concise readable errors with exact location in development', () => {
    const lines: string[] = [];
    const logger = createLogger('development', (_level, line) => {
      lines.push(line);
    });

    logger.error(
      {
        requestId: 'e274ec8a-3ea3',
        method: 'GET',
        path: '/api/games/1',
        statusCode: 500,
        err: new TypeError('Invalid field'),
      },
      'Unhandled server error',
    );

    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain(
      'ERROR Unhandled server error (GET /api/games/1 · 500 · req=e274ec8a)',
    );
    expect(lines[0]).toContain('-> TypeError: Invalid field');
    expect(lines[0]).toContain('-> Ubicación:');
  });

  it('suppresses output when nodeEnv is test', () => {
    const lines: string[] = [];
    const logger = createLogger('test', (_level, line) => {
      lines.push(line);
    });

    logger.info({ path: '/health' }, 'Health check');
    logger.error({ path: '/fail' }, 'Boom');

    expect(lines).toHaveLength(0);
  });
});
