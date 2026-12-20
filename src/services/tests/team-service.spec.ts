import { describe, expect, it, mock } from 'bun:test';
import type { TeamRepository } from '../../repositories/team-repository';
import type { TeamDetailDto, TeamSummaryDto } from '../../types/team';
import { NotFoundError } from '../../utils/errors';
import { getTeamById, listTeams } from '../team-service';

const sampleSummary: TeamSummaryDto = {
  id: 2,
  name: 'Celtics',
  abbreviation: 'BOS',
  city: 'Boston',
  conference: 'East',
  division: 'Atlantic',
  logoUrl: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg',
  primaryColor: '#007A33',
  secondaryColor: '#BA9653',
  championships: 18,
};

const sampleDetail: TeamDetailDto = {
  ...sampleSummary,
  foundedYear: 1946,
  arena: 'TD Garden',
  arenaImageUrl: '/images/arenas/bos.webp',
};

describe('team-service', () => {
  it('lists teams with empty filters by default', async () => {
    const findMany = mock(async () => [sampleSummary]);
    const repository: TeamRepository = {
      findMany,
      findById: mock(async () => undefined),
    };

    const result = await listTeams(undefined, repository);

    expect(result).toEqual([sampleSummary]);
    expect(findMany).toHaveBeenCalledWith({});
  });

  it('lists teams forwarding conference and division filters to repository', async () => {
    const findMany = mock(async () => [sampleSummary]);
    const repository: TeamRepository = {
      findMany,
      findById: mock(async () => undefined),
    };

    const result = await listTeams({ conference: 'East', division: 'Atlantic' }, repository);

    expect(result).toEqual([sampleSummary]);
    expect(findMany).toHaveBeenCalledWith({ conference: 'East', division: 'Atlantic' });
  });

  it('returns team detail when id exists', async () => {
    const repository: TeamRepository = {
      findMany: mock(async () => []),
      findById: mock(async () => sampleDetail),
    };

    const result = await getTeamById(2, repository);

    expect(result).toEqual(sampleDetail);
  });

  it('throws NotFoundError when team does not exist', async () => {
    const repository: TeamRepository = {
      findMany: mock(async () => []),
      findById: mock(async () => undefined),
    };

    await expect(getTeamById(999, repository)).rejects.toThrow(NotFoundError);
  });
});
