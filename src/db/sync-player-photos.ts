import {
  getBbrefHeadshotUrl,
  getNbaHeadshotUrl,
  HISTORICAL_PLAYER_PHOTOS,
} from './history/player-photos';
import { getDb, getPgClient } from './index';

const ESPN_TEAM_IDS = Array.from({ length: 30 }, (_, i) => i + 1);
const NBA_API_DATA_URL =
  'https://raw.githubusercontent.com/swar/nba_api/master/src/nba_api/stats/library/data.py';
const BBGM_PHOTOS_URL =
  'https://raw.githubusercontent.com/alexnoob/BasketBall-GM-Rosters/master/player-photos.json';

function normalizeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

async function fetchActiveEspnHeadshots(): Promise<Map<string, string>> {
  const byName = new Map<string, string>();
  const results = await Promise.allSettled(
    ESPN_TEAM_IDS.map(async (teamId) => {
      const res = await fetch(
        `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${teamId}/roster`,
        {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          signal: AbortSignal.timeout(10000),
        },
      );
      if (!res.ok) return;
      const data = (await res.json()) as {
        athletes?: Array<{ fullName?: string; headshot?: { href?: string } }>;
      };
      for (const athlete of data.athletes ?? []) {
        if (athlete.fullName && athlete.headshot?.href) {
          byName.set(normalizeName(athlete.fullName), athlete.headshot.href);
        }
      }
    }),
  );
  const failed = results.filter((r) => r.status === 'rejected').length;
  if (failed > 0) console.warn(`ESPN roster requests failed: ${failed}`);
  return byName;
}

async function fetchNbaApiPlayerIds(): Promise<Map<string, number>> {
  const res = await fetch(NBA_API_DATA_URL, {
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch nba_api data.py: ${res.status}`);
  }
  const text = await res.text();
  const byName = new Map<string, number>();

  const rowRegex =
    /\[\s*(\d+)\s*,\s*(?:"[^"\n]*"|'[^'\n]*')\s*,\s*(?:"[^"\n]*"|'[^'\n]*')\s*,\s*(?:"([^"\n]*)"|'([^'\n]*)')\s*,\s*(True|False)\s*\]/g;
  for (const match of text.matchAll(rowRegex)) {
    const id = Number(match[1]);
    const fullName = match[2] ?? match[3];
    const isActive = match[4] === 'True';
    if (id && fullName) {
      const norm = normalizeName(fullName);
      byName.set(`${norm}:${isActive}`, id);
      if (!byName.has(norm)) {
        byName.set(norm, id);
      }
    }
  }
  return byName;
}

async function syncPlayerPhotos(): Promise<void> {
  const db = getDb();
  const [espnByName, nbaIdByName, bbgmPhotos] = await Promise.all([
    fetchActiveEspnHeadshots(),
    fetchNbaApiPlayerIds(),
    fetch(BBGM_PHOTOS_URL, { signal: AbortSignal.timeout(15000) })
      .then((r) =>
        r.ok
          ? (r.json() as Promise<Record<string, string>>)
          : ({} as Record<string, string>),
      )
      .catch(() => ({}) as Record<string, string>),
  ]);

  const curatedByName = new Map(
    HISTORICAL_PLAYER_PHOTOS.map((entry) => [
      normalizeName(entry.fullName),
      entry,
    ]),
  );

  const players = await db
    .selectFrom('players')
    .select(['id', 'firstName', 'lastName', 'isActive', 'photoUrl'])
    .execute();

  let updated = 0;

  for (const p of players) {
    const norm = normalizeName(`${p.firstName} ${p.lastName}`);
    let resolvedUrl: string | null = null;

    if (p.isActive && espnByName.has(norm)) {
      resolvedUrl = espnByName.get(norm) ?? null;
    }

    if (!resolvedUrl) {
      const curated = curatedByName.get(norm);
      const nbaId =
        (!p.isActive ? curated?.nbaId : null) ??
        nbaIdByName.get(`${norm}:${p.isActive}`) ??
        nbaIdByName.get(norm) ??
        curated?.nbaId ??
        null;
      if (nbaId) {
        resolvedUrl = getNbaHeadshotUrl(nbaId, '260x190');
      } else if (curated?.bbrefId) {
        resolvedUrl =
          bbgmPhotos[curated.bbrefId] ?? getBbrefHeadshotUrl(curated.bbrefId);
      }
    }

    if (resolvedUrl && resolvedUrl !== p.photoUrl) {
      await db
        .updateTable('players')
        .set({ photoUrl: resolvedUrl })
        .where('id', '=', p.id)
        .execute();
      updated++;
    }
  }

  console.log(
    `Player photos synced: ${updated} updated out of ${players.length} total players`,
  );
  await getPgClient().end();
}

await syncPlayerPhotos();
