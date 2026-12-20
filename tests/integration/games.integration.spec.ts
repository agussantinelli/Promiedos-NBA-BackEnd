import { describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';
import { getNbaTodayDateString } from '../../src/utils/nba-date';

const app = createApp({ corsOrigin: 'http://localhost:5173', nodeEnv: 'test' });

describe('Games API (integration)', () => {
  it('GET /api/games/today returns date and games array', async () => {
    const response = await app.handle(new Request('http://localhost/api/games/today'));

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Array.isArray(body.games)).toBe(true);
  });

  it('GET /api/games/by-date returns seeded games for the game NBA date', async () => {
    const detailResponse = await app.handle(new Request('http://localhost/api/games/1'));
    expect(detailResponse.status).toBe(200);
    const detail = await detailResponse.json();
    const nbaDate = getNbaTodayDateString(new Date(detail.scheduledAt));

    const response = await app.handle(
      new Request(`http://localhost/api/games/by-date?date=${nbaDate}`),
    );

    expect(response.status).toBe(200);
    const games = await response.json();
    expect(games.length).toBeGreaterThanOrEqual(1);
    expect(games[0]).toHaveProperty('homeTeam');
    expect(games[0]).toHaveProperty('awayTeam');
  });

  it('GET /api/games/by-date?date=2026-02-30 returns 400 on invalid calendar date', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/games/by-date?date=2026-02-30'),
    );

    expect(response.status).toBe(400);
  });

  it('GET /api/games/1 returns game detail', async () => {
    const response = await app.handle(new Request('http://localhost/api/games/1'));

    expect(response.status).toBe(200);
    const game = await response.json();
    expect(game.id).toBe(1);
    expect(game).toHaveProperty('quarterScores');
  });

  it('GET /api/games/999999 returns 404', async () => {
    const response = await app.handle(new Request('http://localhost/api/games/999999'));

    expect(response.status).toBe(404);
  });
});
