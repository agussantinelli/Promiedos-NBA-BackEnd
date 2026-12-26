import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type {
  ExternalPlayerSeasonStats,
  NbaDataProvider,
} from '../providers/nba-provider';
import {
  playerRepository,
  type PlayerRepository,
} from '../repositories/player-repository';
import {
  statsRepository,
  type StatsRepository,
} from '../repositories/stats-repository';
import {
  teamRepository,
  type TeamRepository,
} from '../repositories/team-repository';
import type { PlayerSeasonStatsDto } from '../types/stats';
import { NotFoundError } from '../utils/errors';
import {
  computePercentage,
  computePerGameAverage,
  computeStocks,
  roundStat,
} from '../utils/stats-math';

export interface PlayerStatsSyncOptions {
  provider?: Pick<NbaDataProvider, 'fetchPlayerSeasonStats'>;
  cache?: CacheStore;
  teamsRepo?: Pick<TeamRepository, 'findMany'>;
}

export async function getPlayerStats(
  playerId: number,
  repository: StatsRepository = statsRepository,
  playersRepo: PlayerRepository = playerRepository,
  options: PlayerStatsSyncOptions = {},
): Promise<PlayerSeasonStatsDto> {
  const player = await playersRepo.findById(playerId);
  if (!player) {
    throw new NotFoundError(`Player with id ${playerId} not found`);
  }

  const rows = await repository.findPlayerStatRows(playerId);
  let externalStats: ExternalPlayerSeasonStats | null = null;

  if (
    options.provider?.fetchPlayerSeasonStats &&
    repository.findPlayerExternalId
  ) {
    const externalId = await repository
      .findPlayerExternalId(playerId)
      .catch(() => null);
    if (externalId) {
      const cache = options.cache ?? defaultCacheStore;
      const cacheKey = `player:stats:live:${playerId}`;
      externalStats = cache.get<ExternalPlayerSeasonStats>(cacheKey);
      if (!externalStats) {
        externalStats = await options.provider
          .fetchPlayerSeasonStats(externalId)
          .catch(() => null);
        if (externalStats) {
          cache.set(cacheKey, externalStats, CACHE_TTL_MS.STANDINGS);
        }
      }
    }
  }

  const gamesPlayed = rows.length;

  let totalMinutes = 0;
  let totalPoints = 0;
  let totalRebounds = 0;
  let totalAssists = 0;
  let totalSteals = 0;
  let totalBlocks = 0;
  let totalTurnovers = 0;
  let totalFgMade = 0;
  let totalFgAttempted = 0;
  let totalFg3Made = 0;
  let totalFg3Attempted = 0;
  let totalFtMade = 0;
  let totalFtAttempted = 0;

  for (const row of rows) {
    totalMinutes += row.minutes;
    totalPoints += row.points;
    totalRebounds += row.rebounds;
    totalAssists += row.assists;
    totalSteals += row.steals;
    totalBlocks += row.blocks;
    totalTurnovers += row.turnovers;
    totalFgMade += row.fgMade;
    totalFgAttempted += row.fgAttempted;
    totalFg3Made += row.fg3Made;
    totalFg3Attempted += row.fg3Attempted;
    totalFtMade += row.ftMade;
    totalFtAttempted += row.ftAttempted;
  }

  const spg = computePerGameAverage(totalSteals, gamesPlayed);
  const bpg = computePerGameAverage(totalBlocks, gamesPlayed);

  const dbRecentGames = rows.slice(0, 10).map((row) => {
    const isHome = row.homeTeamId === row.teamId;
    const playerTeamScore = isHome ? row.homeScore : row.awayScore;
    const oppTeamScore = isHome ? row.awayScore : row.homeScore;
    const result: 'W' | 'L' | null =
      playerTeamScore != null &&
      oppTeamScore != null &&
      playerTeamScore !== oppTeamScore
        ? playerTeamScore > oppTeamScore
          ? 'W'
          : 'L'
        : null;

    return {
      gameId: row.gameId,
      scheduledAt: row.scheduledAt.toISOString(),
      isHome,
      result,
      opponent: isHome
        ? {
            id: row.awayTeamId,
            name: row.awayTeamName,
            abbreviation: row.awayTeamAbbr,
            city: row.awayTeamCity,
            logoUrl: row.awayTeamLogo,
            primaryColor: row.awayTeamColor,
          }
        : {
            id: row.homeTeamId,
            name: row.homeTeamName,
            abbreviation: row.homeTeamAbbr,
            city: row.homeTeamCity,
            logoUrl: row.homeTeamLogo,
            primaryColor: row.homeTeamColor,
          },
      minutes: row.minutes,
      points: row.points,
      rebounds: row.rebounds,
      assists: row.assists,
      steals: row.steals,
      blocks: row.blocks,
      stocks: computeStocks(row.steals, row.blocks),
      plusMinus: row.plusMinus,
    };
  });

  let recentGames = dbRecentGames;
  if (dbRecentGames.length < 5 && externalStats?.recentGames?.length) {
    const teamsList = await (options.teamsRepo ?? teamRepository)
      .findMany({})
      .catch(() => []);
    const teamByAbbr = new Map(
      teamsList.map((t) => [t.abbreviation.toUpperCase(), t]),
    );
    const existingDates = new Set(
      dbRecentGames.map((g) => g.scheduledAt.slice(0, 10)),
    );

    const extraGames = externalStats.recentGames
      .filter((g) => !existingDates.has(g.scheduledAt.slice(0, 10)))
      .map((g) => {
        const opp = teamByAbbr.get(g.opponentAbbreviation.toUpperCase());
        return {
          gameId: 0,
          scheduledAt: g.scheduledAt,
          isHome: g.isHome,
          result: null as 'W' | 'L' | null,
          opponent: opp
            ? {
                id: opp.id,
                name: opp.name,
                abbreviation: opp.abbreviation,
                city: opp.city,
                logoUrl: opp.logoUrl,
                primaryColor: opp.primaryColor,
              }
            : {
                id: 0,
                name: g.opponentName,
                abbreviation: g.opponentAbbreviation,
                city: '',
                logoUrl: g.opponentLogoUrl,
                primaryColor: null,
              },
          minutes: g.minutes,
          points: g.points,
          rebounds: g.rebounds,
          assists: g.assists,
          steals: g.steals,
          blocks: g.blocks,
          stocks: g.stocks,
          plusMinus: 0,
        };
      });

    recentGames = [...dbRecentGames, ...extraGames]
      .sort(
        (a, b) =>
          new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime(),
      )
      .slice(0, 10);
  }

  return {
    playerId: player.id,
    firstName: player.firstName,
    lastName: player.lastName,
    position: player.position,
    jerseyNumber: player.jerseyNumber,
    photoUrl: player.photoUrl,
    team: player.team
      ? {
          id: player.team.id,
          name: player.team.name,
          abbreviation: player.team.abbreviation,
          city: player.team.city,
          logoUrl: null,
          primaryColor: null,
        }
      : null,
    gamesPlayed: externalStats?.gamesPlayed ?? gamesPlayed,
    mpg: externalStats?.mpg ?? computePerGameAverage(totalMinutes, gamesPlayed),
    ppg: externalStats?.ppg ?? computePerGameAverage(totalPoints, gamesPlayed),
    rpg:
      externalStats?.rpg ?? computePerGameAverage(totalRebounds, gamesPlayed),
    apg: externalStats?.apg ?? computePerGameAverage(totalAssists, gamesPlayed),
    spg: externalStats?.spg ?? spg,
    bpg: externalStats?.bpg ?? bpg,
    stocks: externalStats?.stocks ?? roundStat(computeStocks(spg, bpg)),
    tpg:
      externalStats?.tpg ?? computePerGameAverage(totalTurnovers, gamesPlayed),
    fgPct:
      externalStats?.fgPct ?? computePercentage(totalFgMade, totalFgAttempted),
    fg3Pct:
      externalStats?.fg3Pct ??
      computePercentage(totalFg3Made, totalFg3Attempted),
    ftPct:
      externalStats?.ftPct ?? computePercentage(totalFtMade, totalFtAttempted),
    recentGames,
  };
}
