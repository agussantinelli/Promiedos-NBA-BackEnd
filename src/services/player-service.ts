import {
  historyRepository,
  type HistoryRepository,
} from '../repositories/history-repository';
import {
  playerRepository,
  type PlayerRepository,
} from '../repositories/player-repository';
import type { AwardEntryDto } from '../types/history';
import type {
  ListPlayersFilters,
  PaginatedPlayersDto,
  PlayerAwardCountDto,
  PlayerAwardsDto,
  PlayerDto,
  PlayerHistoricalStintDto,
  PlayerTeamDto,
  PlayerTrajectoryDto,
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

export async function getPlayerAwards(
  playerId: number,
  repository: PlayerRepository = playerRepository,
  historyRepo: Pick<
    HistoryRepository,
    'findAwardsByPlayerId'
  > = historyRepository,
): Promise<PlayerAwardsDto> {
  const player = await repository.findById(playerId);
  if (!player) {
    throw new NotFoundError(`Player with id ${playerId} not found`);
  }

  const awards = await historyRepo.findAwardsByPlayerId(playerId);
  const grouped = new Map<AwardEntryDto['awardType'], number[]>();

  for (const award of awards) {
    const years = grouped.get(award.awardType) ?? [];
    years.push(award.awardYear);
    grouped.set(award.awardType, years);
  }

  const summary: PlayerAwardCountDto[] = Array.from(grouped.entries()).map(
    ([awardType, years]) => ({
      awardType,
      count: years.length,
      years: [...years].sort((a, b) => b - a),
    }),
  );

  return {
    playerId,
    totalAwards: awards.length,
    summary,
    awards,
  };
}

const STINT_HIGHLIGHT_ORDER = [
  'Campeón NBA',
  'Campeón ABA',
  'MVP',
  'Finals MVP',
  'Mejor Defensor',
  'Rookie del Año',
  '6.º Hombre',
  'Más Mejorado',
  'All-NBA',
  'All-Defensive',
  'All-Star',
];

const STINT_HIGHLIGHT_LABELS: Partial<
  Record<AwardEntryDto['awardType'], string>
> = {
  RING_NBA: 'Campeón NBA',
  RING_ABA: 'Campeón ABA',
  MVP: 'MVP',
  FMVP: 'Finals MVP',
  DPOY: 'Mejor Defensor',
  ROY: 'Rookie del Año',
  '6MOY': '6.º Hombre',
  MIP: 'Más Mejorado',
  ALL_NBA_1: 'All-NBA',
  ALL_NBA_2: 'All-NBA',
  ALL_NBA_3: 'All-NBA',
  ALL_DEF_1: 'All-Defensive',
  ALL_DEF_2: 'All-Defensive',
  ALL_STAR: 'All-Star',
};

function formatGroupedHighlight(label: string, years: Set<number>): string {
  const sorted = Array.from(years).sort((a, b) => a - b);
  if (sorted.length <= 5) {
    return `${label} (${sorted.join(', ')})`;
  }
  return `${sorted.length}× ${label} (${sorted[0]}–${sorted[sorted.length - 1]})`;
}

function buildHistoricalStints(
  awards: AwardEntryDto[],
): PlayerHistoricalStintDto[] {
  const stintsByKey = new Map<
    string,
    {
      team: PlayerTeamDto | null;
      league: 'NBA' | 'ABA';
      years: Set<number>;
      awardsCount: number;
      championshipsCount: number;
      groupedHighlights: Map<string, Set<number>>;
    }
  >();

  for (const award of awards) {
    if (award.awardType === 'HOF') {
      continue;
    }

    const league: 'NBA' | 'ABA' = award.league;
    const teamKey = award.team ? String(award.team.id) : 'free';
    const key = `${teamKey}:${league}`;
    const existing = stintsByKey.get(key) ?? {
      team: award.team
        ? {
            id: award.team.id,
            name: award.team.name,
            abbreviation: award.team.abbreviation,
            city: award.team.city,
            logoUrl: award.team.logoUrl,
          }
        : null,
      league,
      years: new Set<number>(),
      awardsCount: 0,
      championshipsCount: 0,
      groupedHighlights: new Map<string, Set<number>>(),
    };

    existing.years.add(award.awardYear);
    existing.awardsCount += 1;
    if (award.awardType === 'RING_NBA' || award.awardType === 'RING_ABA') {
      existing.championshipsCount += 1;
    }
    const highlightLabel = STINT_HIGHLIGHT_LABELS[award.awardType];
    if (highlightLabel) {
      const yearsSet =
        existing.groupedHighlights.get(highlightLabel) ?? new Set<number>();
      yearsSet.add(award.awardYear);
      existing.groupedHighlights.set(highlightLabel, yearsSet);
    }
    stintsByKey.set(key, existing);
  }

  return Array.from(stintsByKey.values())
    .map((entry) => {
      const sortedYears = Array.from(entry.years).sort((a, b) => a - b);
      const highlights: string[] = [];
      for (const label of STINT_HIGHLIGHT_ORDER) {
        const yearsSet = entry.groupedHighlights.get(label);
        if (yearsSet && yearsSet.size > 0) {
          highlights.push(formatGroupedHighlight(label, yearsSet));
        }
      }
      return {
        team: entry.team,
        league: entry.league,
        startYear: sortedYears[0] ?? 0,
        endYear: sortedYears[sortedYears.length - 1] ?? 0,
        awardsCount: entry.awardsCount,
        championshipsCount: entry.championshipsCount,
        highlights,
      };
    })
    .sort((a, b) => b.endYear - a.endYear || b.startYear - a.startYear);
}

export async function getPlayerTrajectory(
  playerId: number,
  repository: PlayerRepository = playerRepository,
  historyRepo: Pick<
    HistoryRepository,
    | 'findAwardsByPlayerId'
    | 'findRetiredJerseysByPlayerId'
    | 'findPlayerChampionshipAppearances'
  > = historyRepository,
): Promise<PlayerTrajectoryDto> {
  const player = await repository.findById(playerId);
  if (!player) {
    throw new NotFoundError(`Player with id ${playerId} not found`);
  }

  const [
    tenures,
    seasonStats,
    awards,
    retiredJerseys,
    championshipAppearances,
  ] = await Promise.all([
    repository.findTenuresByPlayerId
      ? repository.findTenuresByPlayerId(playerId)
      : Promise.resolve([]),
    repository.findSeasonStatsByPlayerId
      ? repository.findSeasonStatsByPlayerId(playerId)
      : Promise.resolve([]),
    historyRepo.findAwardsByPlayerId(playerId),
    historyRepo.findRetiredJerseysByPlayerId(playerId),
    historyRepo.findPlayerChampionshipAppearances(playerId),
  ]);

  const hasCurrentTenure = tenures.some((t) => t.isCurrent);
  const resolvedTenures =
    !hasCurrentTenure && player.isActive !== false && player.team
      ? [
          {
            teamId: player.team.id,
            jerseyNumber: player.jerseyNumber,
            isCurrent: true,
            joinedAt: new Date().toISOString(),
            leftAt: null,
            team: player.team,
          },
          ...tenures,
        ]
      : tenures;

  return {
    playerId,
    tenures: resolvedTenures,
    seasonStats,
    historicalStints: buildHistoricalStints(awards),
    retiredJerseys,
    championshipAppearances,
  };
}
