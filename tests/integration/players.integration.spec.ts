import { afterAll, beforeAll, describe, expect, it } from 'bun:test';
import { createApp } from '../../src/app';
import { getDb } from '../../src/db';

const app = createApp({ corsOrigin: 'http://localhost:5173', nodeEnv: 'test' });

const insertedPlayerIds: number[] = [];

beforeAll(async () => {
  const db = getDb();
  const team = await db
    .selectFrom('teams')
    .select(['id'])
    .limit(1)
    .executeTakeFirst();
  const teamId = team?.id ?? null;

  const fixtures = [
    {
      firstName: 'Nikola',
      lastName: 'Jokic',
      position: 'C',
      jerseyNumber: 15,
      externalId: 'test-int-jokic',
    },
    {
      firstName: 'Jayson',
      lastName: 'Tatum',
      position: 'F',
      jerseyNumber: 0,
      externalId: 'test-int-tatum',
    },
    {
      firstName: 'Stephen',
      lastName: 'Curry',
      position: 'G',
      jerseyNumber: 30,
      externalId: 'test-int-curry',
    },
    {
      firstName: 'LeBron',
      lastName: 'James',
      position: 'F',
      jerseyNumber: 23,
      externalId: 'test-int-james',
    },
  ];

  for (const fixture of fixtures) {
    const existing = await db
      .selectFrom('players')
      .select(['id'])
      .where('externalId', '=', fixture.externalId)
      .executeTakeFirst();
    if (existing) {
      insertedPlayerIds.push(existing.id);
      continue;
    }
    const created = await db
      .insertInto('players')
      .values({
        ...fixture,
        teamId,
        photoUrl:
          'https://a.espncdn.com/combiner/i?img=/i/headshots/nba/players/full/3112335.png',
      })
      .returning(['id'])
      .executeTakeFirstOrThrow();
    insertedPlayerIds.push(created.id);
  }
});

afterAll(async () => {
  if (insertedPlayerIds.length > 0) {
    await getDb()
      .deleteFrom('players')
      .where('id', 'in', insertedPlayerIds)
      .execute();
  }
});

describe('Players API (integration)', () => {
  it('GET /api/players returns paginated seeded players', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/players?page=1&limit=10'),
    );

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

  it('GET /api/players/:id returns player detail', async () => {
    const targetId = insertedPlayerIds[0];
    const response = await app.handle(
      new Request(`http://localhost/api/players/${targetId}`),
    );

    expect(response.status).toBe(200);
    const player = await response.json();
    expect(player.id).toBe(targetId);
    expect(player).toHaveProperty('photoUrl');
  });

  it('GET /api/players/999999 returns 404', async () => {
    const response = await app.handle(
      new Request('http://localhost/api/players/999999'),
    );

    expect(response.status).toBe(404);
  });
});
