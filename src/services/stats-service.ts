import {
  CACHE_TTL_MS,
  defaultCacheStore,
  type CacheStore,
} from '../providers/cache-store';
import type {
  ExternalLeagueLeader,
  ExternalTeamSeasonStats,
  ExternalTeamStanding,
  NbaDataProvider,
} from '../providers/nba-provider';
import {
  statsRepository,
  type AggregatedPlayerStatRow,
  type StatsRepository,
} from '../repositories/stats-repository';
import {
  teamRepository,
  type TeamRepository,
} from '../repositories/team-repository';
import type {
  GameBoxscoreDto,
  PlayerGameBoxscoreDto,
  StatsLeaderDto,
  StatsMetric,
  TeamInternalLeaderDto,
  TeamStatsSummaryDto,
} from '../types/stats';
import type { TeamRosterPlayerDto } from '../types/team';
import { NotFoundError } from '../utils/errors';
import {
  computePerGameAverage,
  computeStocks,
  roundStat,
} from '../utils/stats-math';

export {
  formatMvpTrackerCsv,
  getMvpTracker,
  type MvpTrackerOptions,
} from './mvp-tracker-service';
export {
  getPlayerStats,
  type PlayerStatsSyncOptions,
} from './player-stats-service';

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

export interface TeamStatsSyncOptions {
  provider?: Pick<NbaDataProvider, 'fetchTeamSeasonStats'> &
    Partial<Pick<NbaDataProvider, 'fetchStandings'>>;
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

function getMetricValue(
  row: AggregatedPlayerStatRow,
  metric: StatsMetric,
): number {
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
    case 'fgPct':
    case 'fg3Pct':
      return 0;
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

  let boxscore = await repository.findGameBoxscore(
    gameId,
    meta.homeTeam,
    meta.awayTeam,
  );
  const cache = options.cache ?? defaultCacheStore;
  const syncKey = `boxscore:synced:game:${gameId}`;

  const sumPoints = (players: PlayerGameBoxscoreDto[]) =>
    players.reduce((sum, player) => sum + player.points, 0);

  const isLiveScoreMismatch =
    meta.status === 'live' &&
    boxscore !== null &&
    ((meta.homeScore !== null &&
      meta.homeScore !== undefined &&
      sumPoints(boxscore.home.players) !== meta.homeScore) ||
      (meta.awayScore !== null &&
        meta.awayScore !== undefined &&
        sumPoints(boxscore.away.players) !== meta.awayScore));

  const needsSync =
    !boxscore ||
    (meta.status === 'live' &&
      (!cache.get<boolean>(syncKey) || isLiveScoreMismatch));

  if (
    needsSync &&
    meta.externalId &&
    options.provider?.fetchGameBoxscore
  ) {
    const external = await options.provider
      .fetchGameBoxscore(meta.externalId)
      .catch(() => null);
    if (external && external.teams.length > 0) {
      await repository.upsertGameBoxscore(gameId, external);
      const ttl =
        meta.status === 'live'
          ? CACHE_TTL_MS.LIVE_GAMES
          : CACHE_TTL_MS.PAST_GAMES;
      cache.set(syncKey, true, ttl);
      boxscore = await repository.findGameBoxscore(
        gameId,
        meta.homeTeam,
        meta.awayTeam,
      );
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
      externalLeaders = await options.provider
        .fetchLeagueLeaders()
        .catch(() => []);
      if (externalLeaders.length > 0) {
        cache.set(cacheKey, externalLeaders, CACHE_TTL_MS.STANDINGS);
      }
    }

    if (externalLeaders.length > 0) {
      const teamsList = await (options.teamsRepo ?? teamRepository).findMany(
        {},
      );
      const teamByAbbr = new Map(
        teamsList.map((t) => [t.abbreviation.toUpperCase(), t]),
      );
      const playerIdMap = repository.resolveLeaderPlayerIds
        ? await repository
            .resolveLeaderPlayerIds(externalLeaders)
            .catch(() => new Map<string, number>())
        : new Map<string, number>();

      return externalLeaders
        .filter((item) => (item[metric] ?? 0) > 0)
        .sort((a, b) => (b[metric] ?? 0) - (a[metric] ?? 0) || b.ppg - a.ppg)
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
            value: item[metric] ?? 0,
            ppg: item.ppg,
            rpg: item.rpg,
            apg: item.apg,
            spg: item.spg,
            bpg: item.bpg,
            stocks: item.stocks,
            fgPct: item.fgPct ?? 0,
            fg3Pct: item.fg3Pct ?? 0,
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
        fgPct: 0,
        fg3Pct: 0,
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

  const cache = options.cache ?? defaultCacheStore;

  let externalStats: ExternalTeamSeasonStats | null = null;
  if (options.provider?.fetchTeamSeasonStats) {
    const cacheKey = `team:stats:live:${teamId}`;
    externalStats = cache.get<ExternalTeamSeasonStats>(cacheKey);
    if (!externalStats) {
      externalStats = await options.provider
        .fetchTeamSeasonStats(team.abbreviation)
        .catch(() => null);
      if (externalStats) {
        cache.set(cacheKey, externalStats, CACHE_TTL_MS.STANDINGS);
      }
    }
  }

  let standingOppg: number | undefined;
  if (options.provider?.fetchStandings) {
    const standingsCacheKey = 'standings:live:oppg';
    let standings = cache.get<ExternalTeamStanding[]>(standingsCacheKey);
    if (!standings) {
      standings = await options.provider.fetchStandings().catch(() => []);
      if (standings.length > 0) {
        cache.set(standingsCacheKey, standings, CACHE_TTL_MS.STANDINGS);
      }
    }
    standingOppg = standings.find(
      (s) =>
        s.teamAbbreviation.toUpperCase() === team.abbreviation.toUpperCase(),
    )?.oppg;
  }

  const [rows, recentGames] = await Promise.all([
    repository.findAllPlayerStatRows(teamId),
    teamsRepo.findRecentGames(teamId, 82),
  ]);

  const gamesPlayed = recentGames.length;
  const totalTeamPoints = recentGames.reduce((acc, g) => acc + g.teamScore, 0);
  const totalOpponentPoints = recentGames.reduce(
    (acc, g) => acc + g.opponentScore,
    0,
  );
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

  const ppg =
    externalStats?.ppg ?? computePerGameAverage(totalTeamPoints, gamesPlayed);
  const oppg =
    standingOppg ?? computePerGameAverage(totalOpponentPoints, gamesPlayed);
  const pace = externalStats?.pace ?? 0;
  const ortg =
    externalStats && externalStats.ortg > 0
      ? externalStats.ortg
      : pace > 0
        ? roundStat((ppg / pace) * 100)
        : 0;
  const drtg = pace > 0 && oppg > 0 ? roundStat((oppg / pace) * 100) : 0;
  const netRtg = ortg > 0 && drtg > 0 ? roundStat(ortg - drtg) : 0;
  const spg =
    externalStats?.spg ?? computePerGameAverage(totalSteals, statGames);
  const bpg =
    externalStats?.bpg ?? computePerGameAverage(totalBlocks, statGames);

  return {
    teamId,
    gamesPlayed: externalStats?.gamesPlayed ?? statGames,
    ppg,
    oppg,
    ortg,
    drtg,
    netRtg,
    pace,
    rpg: externalStats?.rpg ?? computePerGameAverage(totalRebounds, statGames),
    apg: externalStats?.apg ?? computePerGameAverage(totalAssists, statGames),
    spg,
    bpg,
    stocks: externalStats?.stocks ?? roundStat(computeStocks(spg, bpg)),
    fgPct: externalStats?.fgPct ?? 0,
    fg3Pct: externalStats?.fg3Pct ?? 0,
    ftPct: externalStats?.ftPct ?? 0,
    leaders: {
      ppg: rankByMetric('ppg'),
      apg: rankByMetric('apg'),
      rpg: rankByMetric('rpg'),
      stocks: rankByMetric('stocks'),
    },
  };
}
