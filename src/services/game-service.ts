import { gameRepository, type GameRepository } from '../repositories/game-repository';
import type { GameDto } from '../types/game';
import { NotFoundError } from '../utils/errors';
import { getNbaDayUtcRange, getNbaTodayDateString } from '../utils/nba-date';

export async function listGamesByDate(
  dateStr: string,
  repository: GameRepository = gameRepository,
): Promise<GameDto[]> {
  const { start, end } = getNbaDayUtcRange(dateStr);
  return repository.findByUtcRange(start, end);
}

export async function listTodayGames(
  now: Date = new Date(),
  repository: GameRepository = gameRepository,
): Promise<{ date: string; games: GameDto[] }> {
  const date = getNbaTodayDateString(now);
  const games = await listGamesByDate(date, repository);
  return { date, games };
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
