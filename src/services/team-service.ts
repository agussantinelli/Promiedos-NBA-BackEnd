import { teamRepository, type TeamRepository } from '../repositories/team-repository';
import type { ListTeamsFilters, TeamDetailDto, TeamSummaryDto } from '../types/team';
import { NotFoundError } from '../utils/errors';

export async function listTeams(
  filters: ListTeamsFilters = {},
  repository: TeamRepository = teamRepository,
): Promise<TeamSummaryDto[]> {
  return repository.findMany(filters);
}

export async function getTeamById(
  id: number,
  repository: TeamRepository = teamRepository,
): Promise<TeamDetailDto> {
  const team = await repository.findById(id);

  if (!team) {
    throw new NotFoundError(`Team with id ${id} not found`);
  }

  return team;
}
