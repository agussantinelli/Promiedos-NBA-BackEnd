import { describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';

const app = createApp({ corsOrigin: 'http://localhost:5173', nodeEnv: 'test' });

describe('Teams API (integration)', () => {
  it('GET /api/teams returns all 30 seeded NBA franchises', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/teams'),
    );

    expect(response.status).toBe(200);
    const teams = await response.json();
    expect(Array.isArray(teams)).toBe(true);
    expect(teams).toHaveLength(30);
    expect(teams[0]).toHaveProperty('abbreviation');
    expect(teams[0]).toHaveProperty('logoUrl');
  });

  it('GET /api/teams?conference=East returns 15 Eastern Conference teams', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/teams?conference=East'),
    );

    expect(response.status).toBe(200);
    const teams = await response.json();
    expect(teams).toHaveLength(15);
  });

  it('GET /api/teams/1 returns team detail with arenaImageUrl', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/teams/1'),
    );

    expect(response.status).toBe(200);
    const team = await response.json();
    expect(team.id).toBe(1);
    expect(team).toHaveProperty('arena');
    expect(team).toHaveProperty('arenaImageUrl');
  });

  it('GET /api/teams/999999 returns 404', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/teams/999999'),
    );

    expect(response.status).toBe(404);
  });

  it('GET /api/teams/abc returns 400 validation error', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/teams/abc'),
    );

    expect(response.status).toBe(400);
  });
});
