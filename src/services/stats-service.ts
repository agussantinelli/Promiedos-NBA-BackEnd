import { CACHE_TTL_MS, defaultCacheStore, type CacheStore } from '../providers/cache-store';
import type {
  ExternalLeagueLeader,
  ExternalPlayerSeasonStats,
  ExternalTeamSeasonStats,
  NbaDataProvider,
} from '../providers/nba-provider';
import { playerRepository, type PlayerRepository } from '../repositories/player-repository';
import {
  statsRepository,
  type AggregatedPlayerStatRow,
  type StatsRepository,
} from '../repositories/stats-repository';
import { teamRepository, type TeamRepository } from '../repositories/team-repository';
import type {
  GameBoxscoreDto,
  PlayerGameBoxscoreDto,
  PlayerSeasonStatsDto,
  StatsLeaderDto,
  StatsMetric,
  TeamInternalLeaderDto,
  TeamStatsSummaryDto,
} from '../types/stats';
import type { TeamRosterPlayerDto } from '../types/team';
import { NotFoundError } from '../utils/errors';
import { computePercentage, computePerGameAverage, computeStocks, roundStat } from '../utils/stats-math';

export interface BoxscoreSyncOptions {
  provider?: Pick<NbaDataProvider, 'fetchGameBoxscore'>;
  cache?: CacheStore;
  teamsRepo?: Pick<TeamRepository, 'findRosterPlayers'>;
}

export interface LeadersSyncOptions {
  provider?: Pick<NbaDataProvider, 'fetchLeagueLeaders'>;
  cache?: CacheStore;
  teamsRepo?: Pick<TeamRepository, 'findMany'>;
}

export interface PlayerStatsSyncOptions {
  provider?: Pick<NbaDataProvider, 'fetchPlayerSeasonStats'>;
  cache?: CacheStore;
}

export interface TeamStatsSyncOptions {
  provider?: Pick<NbaDataProvider, 'fetchTeamSeasonStats'>;
  cache?: CacheStore;
}

function mergeDnpRosterPlayers(
  existingPlayers: PlayerGameBoxscoreDto[],
  rosterPlayers: TeamRosterPlayerDto[],
): PlayerGameBoxscoreDto[] {
  const playedIds = new Set(existingPlayers.map((p) => p.playerId));
  const dnpPlayers: PlayerGameBoxscoreDto[] = [];

  for (const player of rosterPlayers) {
    if (playedIds.has(player.id)) {
      continue;
    }
    dnpPlayers.push({
      playerId: player.id,
      firstName: player.firstName,
      lastName: player.lastName,
      position: player.position,
      jerseyNumber: player.jerseyNumber,
      photoUrl: player.photoUrl,
      started: false,
      didNotPlay: true,
      minutes: 0,
      points: 0,
      rebounds: 0,
      assists: 0,
      steals: 0,
      blocks: 0,
      stocks: 0,
      turnovers: 0,
      fgMade: 0,
      fgAttempted: 0,
      fg3Made: 0,
      fg3Attempted: 0,
      ftMade: 0,
      ftAttempted: 0,
      plusMinus: 0,
    });
  }

  return [...existingPlayers, ...dnpPlayers];
}

function getMetricValue(row: AggregatedPlayerStatRow, metric: StatsMetric): number {
  switch (metric) {
    case 'ppg':
      return computePerGameAverage(row.totalPoints, row.gamesPlayed);
    case 'apg':
      return computePerGameAverage(row.totalAssists, row.gamesPlayed);
    case 'rpg':
      return computePerGameAverage(row.totalRebounds, row.gamesPlayed);
    case 'spg':
      return computePerGameAverage(row.totalSteals, row.gamesPlayed);
    case 'bpg':
      return computePerGameAverage(row.totalBlocks, row.gamesPlayed);
    case 'stocks':
      return computePerGameAverage(
        computeStocks(row.totalSteals, row.totalBlocks),
        row.gamesPlayed,
      );
  }
}

export async function getGameBoxscore(
  gameId: number,
  repository: StatsRepository = statsRepository,
  options: BoxscoreSyncOptions = {},
): Promise<GameBoxscoreDto | null> {
  const meta = await repository.findGameBoxscoreMeta(gameId);
  if (!meta || meta.status === 'scheduled') {
    return null;
  }

  let boxscore = await repository.findGameBoxscore(gameId, meta.homeTeam, meta.awayTeam);
  const cache = options.cache ?? defaultCacheStore;
  const syncKey = `boxscore:synced:game:${gameId}`;

  const needsSync = !boxscore || (meta.status === 'live' && !cache.get<boolean>(syncKey));

  if (needsSync && meta.externalId && options.provider?.fetchGameBoxscore && !cache.get<boolean>(syncKey)) {
    const external = await options.provider.fetchGameBoxscore(meta.externalId).catch(() => null);
    if (external && external.teams.length > 0) {
      await repository.upsertGameBoxscore(gameId, external);
      const ttl = meta.status === 'live' ? CACHE_TTL_MS.LIVE_GAMES : CACHE_TTL_MS.PAST_GAMES;
      cache.set(syncKey, true, ttl);
      boxscore = await repository.findGameBoxscore(gameId, meta.homeTeam, meta.awayTeam);
    }
  }

  if (!boxscore) {
    return null;
  }

  const rosterReader = options.teamsRepo ?? teamRepository;
  const [awayRoster, homeRoster] = await Promise.all([
    rosterReader.findRosterPlayers(meta.awayTeam.id).catch(() => []),
    rosterReader.findRosterPlayers(meta.homeTeam.id).catch(() => []),
  ]);

  return {
    away: {
      team: boxscore.away.team,
      players: mergeDnpRosterPlayers(boxscore.away.players, awayRoster),
    },
    home: {
      team: boxscore.home.team,
      players: mergeDnpRosterPlayers(boxscore.home.players, homeRoster),
    },
  };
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

  if (options.provider?.fetchPlayerSeasonStats && repository.findPlayerExternalId) {
    const externalId = await repository.findPlayerExternalId(playerId).catch(() => null);
    if (externalId) {
      const cache = options.cache ?? defaultCacheStore;
      const cacheKey = `player:stats:live:${playerId}`;
      externalStats = cache.get<ExternalPlayerSeasonStats>(cacheKey);
      if (!externalStats) {
        externalStats = await options.provider.fetchPlayerSeasonStats(externalId).catch(() => null);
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
    rpg: externalStats?.rpg ?? computePerGameAverage(totalRebounds, gamesPlayed),
    apg: externalStats?.apg ?? computePerGameAverage(totalAssists, gamesPlayed),
    spg: externalStats?.spg ?? spg,
    bpg: externalStats?.bpg ?? bpg,
    stocks: externalStats?.stocks ?? roundStat(computeStocks(spg, bpg)),
    tpg: externalStats?.tpg ?? computePerGameAverage(totalTurnovers, gamesPlayed),
    fgPct: externalStats?.fgPct ?? computePercentage(totalFgMade, totalFgAttempted),
    fg3Pct: externalStats?.fg3Pct ?? computePercentage(totalFg3Made, totalFg3Attempted),
    ftPct: externalStats?.ftPct ?? computePercentage(totalFtMade, totalFtAttempted),
    recentGames: rows.slice(0, 10).map((row) => {
      const isHome = row.homeTeamId === row.teamId;
      return {
        gameId: row.gameId,
        scheduledAt: row.scheduledAt.toISOString(),
        isHome,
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
    }),
  };
}

export async function getStatsLeaders(
  metric: StatsMetric = 'ppg',
  limit = 20,
  repository: StatsRepository = statsRepository,
  options: LeadersSyncOptions = {},
): Promise<StatsLeaderDto[]> {
  if (options.provider?.fetchLeagueLeaders) {
    const cache = options.cache ?? defaultCacheStore;
    const cacheKey = 'stats:leaders:live';
    let externalLeaders = cache.get<ExternalLeagueLeader[]>(cacheKey);

    if (!externalLeaders) {
      externalLeaders = await options.provider.fetchLeagueLeaders().catch(() => []);
      if (externalLeaders.length > 0) {
        cache.set(cacheKey, externalLeaders, CACHE_TTL_MS.STANDINGS);
      }
    }

    if (externalLeaders.length > 0) {
      const teamsList = await (options.teamsRepo ?? teamRepository).findMany({});
      const teamByAbbr = new Map(teamsList.map((t) => [t.abbreviation.toUpperCase(), t]));
      const playerIdMap = repository.resolveLeaderPlayerIds
        ? await repository.resolveLeaderPlayerIds(externalLeaders).catch(() => new Map<string, number>())
        : new Map<string, number>();

      return externalLeaders
        .filter((item) => item[metric] > 0)
        .sort((a, b) => b[metric] - a[metric] || b.ppg - a.ppg)
        .slice(0, limit)
        .map((item, index) => {
          const team = teamByAbbr.get(item.teamAbbreviation.toUpperCase());
          return {
            rank: index + 1,
            playerId: playerIdMap.get(item.externalId) ?? 0,
            firstName: item.firstName,
            lastName: item.lastName,
            position: item.position,
            photoUrl: item.photoUrl,
            team: team
              ? {
                  id: team.id,
                  name: team.name,
                  abbreviation: team.abbreviation,
                  city: team.city,
                  logoUrl: team.logoUrl,
                  primaryColor: team.primaryColor,
                }
              : null,
            gamesPlayed: item.gamesPlayed,
            value: item[metric],
            ppg: item.ppg,
            rpg: item.rpg,
            apg: item.apg,
            spg: item.spg,
            bpg: item.bpg,
            stocks: item.stocks,
          };
        });
    }
  }

  const rows = await repository.findAllPlayerStatRows();

  const sorted = rows
    .filter((row) => row.gamesPlayed > 0)
    .map((row) => {
      const spg = computePerGameAverage(row.totalSteals, row.gamesPlayed);
      const bpg = computePerGameAverage(row.totalBlocks, row.gamesPlayed);
      return {
        playerId: row.playerId,
        firstName: row.firstName,
        lastName: row.lastName,
        position: row.position,
        photoUrl: row.photoUrl,
        team:
          row.teamId && row.teamName && row.teamAbbreviation && row.teamCity
            ? {
                id: row.teamId,
                name: row.teamName,
                abbreviation: row.teamAbbreviation,
                city: row.teamCity,
                logoUrl: row.teamLogoUrl,
                primaryColor: row.teamPrimaryColor,
              }
            : null,
        gamesPlayed: row.gamesPlayed,
        value: getMetricValue(row, metric),
        ppg: computePerGameAverage(row.totalPoints, row.gamesPlayed),
        rpg: computePerGameAverage(row.totalRebounds, row.gamesPlayed),
        apg: computePerGameAverage(row.totalAssists, row.gamesPlayed),
        spg,
        bpg,
        stocks: roundStat(computeStocks(spg, bpg)),
      };
    })
    .sort((a, b) => b.value - a.value || b.ppg - a.ppg)
    .slice(0, limit);

  return sorted.map((item, index) => ({
    rank: index + 1,
    ...item,
  }));
}

export async function getTeamStatsSummary(
  teamId: number,
  repository: StatsRepository = statsRepository,
  teamsRepo: TeamRepository = teamRepository,
  options: TeamStatsSyncOptions = {},
): Promise<TeamStatsSummaryDto> {
  const team = await teamsRepo.findById(teamId);
  if (!team) {
    throw new NotFoundError(`Team with id ${teamId} not found`);
  }

  let externalStats: ExternalTeamSeasonStats | null = null;
  if (options.provider?.fetchTeamSeasonStats) {
    const cache = options.cache ?? defaultCacheStore;
    const cacheKey = `team:stats:live:${teamId}`;
    externalStats = cache.get<ExternalTeamSeasonStats>(cacheKey);
    if (!externalStats) {
      externalStats = await options.provider.fetchTeamSeasonStats(team.abbreviation).catch(() => null);
      if (externalStats) {
        cache.set(cacheKey, externalStats, CACHE_TTL_MS.STANDINGS);
      }
    }
  }

  const [rows, recentGames] = await Promise.all([
    repository.findAllPlayerStatRows(teamId),
    teamsRepo.findRecentGames(teamId, 82),
  ]);

  const gamesPlayed = recentGames.length;
  const totalTeamPoints = recentGames.reduce((acc, g) => acc + g.teamScore, 0);
  const totalRebounds = rows.reduce((acc, r) => acc + r.totalRebounds, 0);
  const totalAssists = rows.reduce((acc, r) => acc + r.totalAssists, 0);
  const totalSteals = rows.reduce((acc, r) => acc + r.totalSteals, 0);
  const totalBlocks = rows.reduce((acc, r) => acc + r.totalBlocks, 0);

  const statGames = Math.max(
    gamesPlayed,
    rows.reduce((max, r) => Math.max(max, r.gamesPlayed), 0),
  );

  const rankByMetric = (metric: StatsMetric): TeamInternalLeaderDto[] =>
    [...rows]
      .filter((r) => r.gamesPlayed > 0)
      .map((r) => ({
        playerId: r.playerId,
        firstName: r.firstName,
        lastName: r.lastName,
        position: r.position,
        photoUrl: r.photoUrl,
        gamesPlayed: r.gamesPlayed,
        value: getMetricValue(r, metric),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

  const spg = externalStats?.spg ?? computePerGameAverage(totalSteals, statGames);
  const bpg = externalStats?.bpg ?? computePerGameAverage(totalBlocks, statGames);

  return {
    teamId,
    gamesPlayed: externalStats?.gamesPlayed ?? statGames,
    ppg: externalStats?.ppg ?? computePerGameAverage(totalTeamPoints, gamesPlayed),
    rpg: externalStats?.rpg ?? computePerGameAverage(totalRebounds, statGames),
    apg: externalStats?.apg ?? computePerGameAverage(totalAssists, statGames),
    spg,
    bpg,
    stocks: externalStats?.stocks ?? roundStat(computeStocks(spg, bpg)),
    leaders: {
      ppg: rankByMetric('ppg'),
      apg: rankByMetric('apg'),
      rpg: rankByMetric('rpg'),
      stocks: rankByMetric('stocks'),
    },
  };
}
