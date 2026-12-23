import {
  playerRepository,
  type PlayerRepository,
} from '../repositories/player-repository';
import type {
  ListPlayersFilters,
  PaginatedPlayersDto,
  PlayerDto,
} from '../types/player';
import { NotFoundError } from '../utils/errors';

export async function listPlayers(
  filters: ListPlayersFilters,
  repository: PlayerRepository = playerRepository,
): Promise<PaginatedPlayersDto> {
  const { items, total } = await repository.findPaginated(filters);
  const totalPages = total === 0 ? 0 : Math.ceil(total / filters.limit);

  return {
    items,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages,
    },
  };
}

export async function getPlayerById(
  id: number,
  repository: PlayerRepository = playerRepository,
): Promise<PlayerDto> {
  const player = await repository.findById(id);

  if (!player) {
    throw new NotFoundError(`Player with id ${id} not found`);
  }

  return player;
}
