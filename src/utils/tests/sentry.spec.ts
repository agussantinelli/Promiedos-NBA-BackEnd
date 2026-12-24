import { describe, expect, it } from 'bun:test';
import { createSentryClient, type SentryAdapter } from '../sentry';

describe('createSentryClient', () => {
  it('stays disabled when DSN is null or empty or nodeEnv is test', () => {
    let initialized = 0;
    let captured = 0;
    const adapter: SentryAdapter = {
      init: () => {
        initialized += 1;
      },
      captureException: () => {
        captured += 1;
      },
    };

    const emptyClient = createSentryClient(null, 'production', adapter);
    const testClient = createSentryClient(
      'https://key@sentry.io/1',
      'test',
      adapter,
    );

    emptyClient.captureServerException(new Error('boom'), { statusCode: 500 });
    testClient.captureServerException(new Error('boom'), { statusCode: 500 });

    expect(emptyClient.enabled).toBe(false);
    expect(testClient.enabled).toBe(false);
    expect(initialized).toBe(0);
    expect(captured).toBe(0);
  });

  it('initializes and forwards 5xx errors when DSN is configured outside test', () => {
    const initCalls: Array<{ dsn: string; environment: string }> = [];
    const capturedCalls: Array<{
      error: unknown;
      extra: Record<string, unknown>;
    }> = [];

    const adapter: SentryAdapter = {
      init: (options) => {
        initCalls.push(options);
      },
      captureException: (error, context) => {
        capturedCalls.push({ error, extra: context.extra });
      },
    };

    const client = createSentryClient(
      ' https://key@sentry.io/123 ',
      'production',
      adapter,
    );
    const err = new Error('Database timeout');
    client.captureServerException(err, {
      requestId: 'req-1',
      method: 'GET',
      path: '/api/games/today',
      statusCode: 500,
    });

    expect(client.enabled).toBe(true);
    expect(initCalls).toEqual([
      { dsn: 'https://key@sentry.io/123', environment: 'production' },
    ]);
    expect(capturedCalls).toEqual([
      {
        error: err,
        extra: {
          requestId: 'req-1',
          method: 'GET',
          path: '/api/games/today',
          statusCode: 500,
        },
      },
    ]);
  });
});
