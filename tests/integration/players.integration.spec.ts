import { describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';

const app = createApp({ corsOrigin: 'http://localhost:5173', nodeEnv: 'test' });

describe('Players API (integration)', () => {
  it('GET /api/players returns paginated seeded players', async () => {
    const response = await app.handle(new Request('http://localhost/api/players?page=1&limit=10'));

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.items.length).toBeGreaterThanOrEqual(4);
    expect(body.pagination.page).toBe(1);
    expect(body.pagination.limit).toBe(10);
    expect(body.items[0]).toHaveProperty('photoUrl');
  });

  it('GET /api/players?search=Jokic filters by name', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/players?search=Jokic'),
    );

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.items.length).toBeGreaterThanOrEqual(1);
    expect(body.items[0].lastName).toBe('Jokic');
  });

  it('GET /api/players/1 returns player detail', async () => {
    const response = await app.handle(new Request('http://localhost/api/players/1'));

    expect(response.status).toBe(200);
    const player = await response.json();
    expect(player.id).toBe(1);
    expect(player).toHaveProperty('photoUrl');
  });

  it('GET /api/players/999999 returns 404', async () => {
    const response = await app.handle(new Request('http://localhost/api/players/999999'));

    expect(response.status).toBe(404);
  });
});
