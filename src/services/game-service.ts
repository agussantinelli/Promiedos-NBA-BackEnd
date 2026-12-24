import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type {
  ExternalGameTeamRecords,
  ExternalTeamStanding,
  NbaDataProvider,
} from '../providers/nba-provider';
import {
  gameRepository,
  type GameRepository,
} from '../repositories/game-repository';
import type { GameDto, GamePhase } from '../types/game';
import { NotFoundError } from '../utils/errors';
import { getNbaDayUtcRange, getNbaTodayDateString } from '../utils/nba-date';

export function enrichGameWithPhase(game: GameDto): GameDto {
  if (game.phase) {
    return game;
  }
  const dateStr = getNbaTodayDateString(new Date(game.scheduledAt));
  const [, monthRaw, dayRaw] = dateStr.split('-').map(Number);
  const month = monthRaw ?? 0;
  const day = dayRaw ?? 0;

  let phase: GamePhase = 'REGULAR';
  let roundLabel: string | null = null;
  let isElimination = false;

  if (month === 4 && day >= 12 && day <= 16) {
    phase = 'PLAY_IN';
    roundLabel = 'Play-In';
    isElimination = day >= 14;
  } else if ((month === 4 && day >= 17) || month === 5 || month === 6) {
    phase = 'PLAYOFF';
    if (month === 4 || (month === 5 && day <= 3)) {
      roundLabel = '1.ª Ronda';
    } else if (month === 5 && day <= 18) {
      roundLabel = 'Semifinales de Conf.';
    } else if (month === 5 || (month === 6 && day <= 2)) {
      roundLabel = 'Finales de Conf.';
    } else {
      roundLabel = 'Finales NBA';
    }
  }

  return {
    ...game,
    phase,
    roundLabel,
    isElimination,
  };
}

export interface ListGamesOptions {
  syncDate?: (dateStr: string) => Promise<unknown>;
  cache?: CacheStore;
  now?: Date;
}

function shiftDateString(dateStr: string, deltaDays: number): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const utc = new Date(Date.UTC(year!, month! - 1, day! + deltaDays));
  return utc.toISOString().slice(0, 10);
}

function mergeUniqueGames(base: GameDto[], extra: GameDto[]): GameDto[] {
  const byId = new Map<number, GameDto>();
  for (const game of base) {
    byId.set(game.id, game);
  }
  for (const game of extra) {
    if (!byId.has(game.id)) {
      byId.set(game.id, game);
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => a.scheduledAt.localeCompare(b.scheduledAt) || a.id - b.id,
  );
}

export async function listGamesByDate(
  dateStr: string,
  repository: GameRepository = gameRepository,
  options: ListGamesOptions = {},
): Promise<GameDto[]> {
  const { start, end } = getNbaDayUtcRange(dateStr);
  const cache = options.cache ?? defaultCacheStore;
  const syncKey = `synced:date:${dateStr}`;

  if (options.syncDate && !cache.get<boolean>(syncKey)) {
    await options.syncDate(dateStr).catch(() => undefined);
    cache.set(syncKey, true, CACHE_TTL_MS.TODAY_GAMES);
  }

  const baseGames = (await repository.findByUtcRange(start, end)).map(
    enrichGameWithPhase,
  );
  const todayStr = getNbaTodayDateString(options.now ?? new Date());
  const yesterdayStr = shiftDateString(todayStr, -1);

  if (dateStr !== todayStr && dateStr !== yesterdayStr) {
    return baseGames;
  }

  const adjacentDate = dateStr === todayStr ? yesterdayStr : todayStr;
  const adjacentSyncKey = `synced:date:${adjacentDate}`;
  if (options.syncDate && !cache.get<boolean>(adjacentSyncKey)) {
    await options.syncDate(adjacentDate).catch(() => undefined);
    cache.set(adjacentSyncKey, true, CACHE_TTL_MS.TODAY_GAMES);
  }

  const { start: adjStart, end: adjEnd } = getNbaDayUtcRange(adjacentDate);
  const liveGames = (await repository.findLiveGames()).map(enrichGameWithPhase);
  const adjacentLiveGames = liveGames.filter((game) => {
    if (game.status !== 'live') {
      return false;
    }
    const scheduledMs = new Date(game.scheduledAt).getTime();
    return scheduledMs >= adjStart.getTime() && scheduledMs < adjEnd.getTime();
  });

  if (adjacentLiveGames.length === 0) {
    return baseGames;
  }

  return mergeUniqueGames(baseGames, adjacentLiveGames);
}

export async function listTodayGames(
  now: Date = new Date(),
  repository: GameRepository = gameRepository,
  options: ListGamesOptions = {},
): Promise<{ date: string; games: GameDto[] }> {
  const date = getNbaTodayDateString(now);
  const games = await listGamesByDate(date, repository, { ...options, now });
  return { date, games };
}

export async function listLiveGames(
  repository: GameRepository = gameRepository,
  cache: CacheStore = defaultCacheStore,
): Promise<GameDto[]> {
  const cached = cache.get<GameDto[]>('games:live');
  if (cached) {
    return cached;
  }

  const games = (await repository.findLiveGames()).map(enrichGameWithPhase);
  cache.set('games:live', games, CACHE_TTL_MS.LIVE_GAMES);
  return games;
}

export async function getGameById(
  id: number,
  repository: GameRepository = gameRepository,
): Promise<GameDto> {
  const game = await repository.findById(id);

  if (!game) {
    throw new NotFoundError(`Game with id ${id} not found`);
  }

  return enrichGameWithPhase(game);
}

export interface GameRecordsOptions {
  provider?: Partial<
    Pick<NbaDataProvider, 'fetchGameTeamRecords' | 'fetchStandings'>
  >;
  cache?: CacheStore;
}

export async function getGameTeamRecords(
  game: GameDto,
  externalId: string | null,
  options: GameRecordsOptions = {},
): Promise<ExternalGameTeamRecords> {
  const cache = options.cache ?? defaultCacheStore;

  if (game.status === 'final') {
    const cacheKey = `game:records:${game.id}`;
    const cached = cache.get<ExternalGameTeamRecords>(cacheKey);
    if (cached) {
      return cached;
    }

    if (externalId && options.provider?.fetchGameTeamRecords) {
      const records = await options.provider
        .fetchGameTeamRecords(externalId)
        .catch(() => null);
      if (records && (records.homeRecord || records.awayRecord)) {
        cache.set(cacheKey, records, CACHE_TTL_MS.PAST_GAMES);
        return records;
      }
    }

    return { homeRecord: null, awayRecord: null };
  }

  if (options.provider?.fetchStandings) {
    const standingsCacheKey = 'standings:live:oppg';
    let standings = cache.get<ExternalTeamStanding[]>(standingsCacheKey);
    if (!standings) {
      standings = await options.provider.fetchStandings().catch(() => []);
      if (standings.length > 0) {
        cache.set(standingsCacheKey, standings, CACHE_TTL_MS.STANDINGS);
      }
    }

    const findRecord = (abbr: string): string | null => {
      const entry = standings?.find(
        (s) => s.teamAbbreviation.toUpperCase() === abbr.toUpperCase(),
      );
      return entry ? `${entry.wins}-${entry.losses}` : null;
    };

    const homeRecord = findRecord(game.homeTeam.abbreviation);
    const awayRecord = findRecord(game.awayTeam.abbreviation);
    if (homeRecord || awayRecord) {
      return { homeRecord, awayRecord };
    }
  }

  if (externalId && options.provider?.fetchGameTeamRecords) {
    const records = await options.provider
      .fetchGameTeamRecords(externalId)
      .catch(() => null);
    if (records) {
      return records;
    }
  }

  return { homeRecord: null, awayRecord: null };
}
