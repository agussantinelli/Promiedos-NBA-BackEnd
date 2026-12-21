import { CACHE_TTL_MS, defaultCacheStore, type CacheStore } from '../integrations/cache-store';
import { gameRepository, type GameRepository } from '../repositories/game-repository';
import type { GameDto } from '../types/game';
import { NotFoundError } from '../utils/errors';
import { getNbaDayUtcRange, getNbaTodayDateString } from '../utils/nba-date';

export interface ListGamesOptions {
  syncDate?: (dateStr: string) => Promise<unknown>;
  cache?: CacheStore;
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

  return repository.findByUtcRange(start, end);
}

export async function listTodayGames(
  now: Date = new Date(),
  repository: GameRepository = gameRepository,
  options: ListGamesOptions = {},
): Promise<{ date: string; games: GameDto[] }> {
  const date = getNbaTodayDateString(now);
  const games = await listGamesByDate(date, repository, options);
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

  const games = await repository.findLiveGames();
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

  return game;
}
