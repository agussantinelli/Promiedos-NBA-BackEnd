import { describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';

const app = createApp(
  { corsOrigin: 'http://localhost:5173', nodeEnv: 'test' },
  { checkDbReady: async () => true },
);

describe('GET /health & security (integration)', () => {
  it('returns 200 OK with status ok, CORS header, and OWASP security headers', async () => {
    const response = await app.handle(
      new Request('http://localhost/health', {
        headers: { origin: 'http://localhost:5173' },
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('access-control-allow-origin')).toBe(
      'http://localhost:5173',
    );
    expect(response.headers.get('x-request-id')).toBeTruthy();
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(response.headers.get('x-frame-options')).toBe('DENY');
    expect(response.headers.get('referrer-policy')).toBe(
      'strict-origin-when-cross-origin',
    );
    expect(response.headers.get('strict-transport-security')).toBe(
      'max-age=31536000; includeSubDomains',
    );
    expect(await response.json()).toEqual({ status: 'ok' });
  });

  it('returns Access-Control-Allow-Origin for SSR requests without Origin header', async () => {
    const response = await app.handle(new Request('http://localhost/health'));

    expect(response.status).toBe(200);
    expect(response.headers.get('access-control-allow-origin')).toBe(
      'http://localhost:5173',
    );
  });

  it('returns 200 on GET /health/ready when database is up and 503 when down', async () => {
    const readyRes = await app.handle(
      new Request('http://localhost/health/ready'),
    );
    expect(readyRes.status).toBe(200);
    expect(await readyRes.json()).toEqual({
      status: 'ready',
      database: 'up',
    });

    const downApp = createApp(
      { corsOrigin: 'http://localhost:5173', nodeEnv: 'test' },
      { checkDbReady: async () => false },
    );
    const downRes = await downApp.handle(
      new Request('http://localhost/health/ready'),
    );
    expect(downRes.status).toBe(503);
    expect(await downRes.json()).toEqual({
      status: 'not_ready',
      database: 'down',
    });
  });

  it('returns 429 with Retry-After when API rate limit is exceeded', async () => {
    const limitedApp = createApp(
      { corsOrigin: 'http://localhost:5173', nodeEnv: 'test' },
      {
        checkDbReady: async () => true,
        rateLimit: { maxRequests: 2, windowMs: 30_000 },
      },
    );

    const headers = { 'x-forwarded-for': '203.0.113.50' };
    const first = await limitedApp.handle(
      new Request('http://localhost/api/unknown-a', { headers }),
    );
    const second = await limitedApp.handle(
      new Request('http://localhost/api/unknown-b', { headers }),
    );
    const third = await limitedApp.handle(
      new Request('http://localhost/api/unknown-c', { headers }),
    );

    expect(first.status).toBe(404);
    expect(second.status).toBe(404);
    expect(third.status).toBe(429);
    expect(third.headers.get('retry-after')).toBeTruthy();
    expect(third.headers.get('x-content-type-options')).toBe('nosniff');
    const body = await third.json();
    expect(body.error).toBe('TOO_MANY_REQUESTS');
  });

  it('returns 404 JSON on unknown route', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/unknown-route'),
    );

    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error).toBe('NOT_FOUND');
  });
});
