import { describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';

const app = createApp({ corsOrigin: 'http://localhost:5173', nodeEnv: 'test' });

describe('GET /health (integration)', () => {
  it('returns 200 OK with status ok and CORS header', async () => {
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
    expect(await response.json()).toEqual({ status: 'ok' });
  });

  it('returns Access-Control-Allow-Origin for SSR requests without Origin header', async () => {
    const response = await app.handle(new Request('http://localhost/health'));

    expect(response.status).toBe(200);
    expect(response.headers.get('access-control-allow-origin')).toBe(
      'http://localhost:5173',
    );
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
