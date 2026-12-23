import { describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';

const app = createApp({ corsOrigin: 'http://localhost:5173', nodeEnv: 'test' });

describe('Stats API (integration)', () => {
  it('GET /api/stats/leaders returns 200 and array for valid metric', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/stats/leaders?metric=stocks&limit=10'),
    );

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  it('GET /api/stats/leaders?metric=invalid returns 400 validation error', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/stats/leaders?metric=invalid'),
    );

    expect(response.status).toBe(400);
  });

  it('GET /api/teams/2/stats returns team stats summary', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/teams/2/stats'),
    );

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.teamId).toBe(2);
    expect(body).toHaveProperty('leaders');
  });
});
