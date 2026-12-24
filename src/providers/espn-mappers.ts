import type { Conference, GameStatus } from '../db/schema';
import {
  computeStocks,
  parseMadeAttempted,
  parseMinutesString,
  roundStat,
} from '../utils/stats-math';
import type {
  EspnAthleteOverviewPayload,
  EspnGameRecordsPayload,
  EspnLeadersPayload,
  EspnRosterPayload,
  EspnSchedulePayload,
  EspnScoreboardPayload,
  EspnStandingsPayload,
  EspnSummaryPayload,
  EspnTeamStatsPayload,
} from './espn-schemas';
import type {
  ExternalBoxscorePlayerStat,
  ExternalBroadcaster,
  ExternalGameBoxscore,
  ExternalGameSnapshot,
  ExternalGameTeamRecords,
  ExternalLeagueLeader,
  ExternalPlayerRecentGame,
  ExternalPlayerSeasonStats,
  ExternalRosterPlayer,
  ExternalTeamRoster,
  ExternalTeamSeasonStats,
  ExternalTeamStanding,
} from './nba-provider';

const ESPN_ABBR_MAP: Record<string, string> = {
  GS: 'GSW',
  NO: 'NOP',
  NY: 'NYK',
  SA: 'SAS',
  UTAH: 'UTA',
  WSH: 'WAS',
};

export function normalizeAbbr(raw: string): string {
  const upper = raw.toUpperCase();
  return ESPN_ABBR_MAP[upper] ?? upper;
}

export function mapEspnState(state: string): GameStatus {
  if (state === 'in') {
    return 'live';
  }
  if (state === 'post') {
    return 'final';
  }
  return 'scheduled';
}

function mapArgentinaBroadcaster(rawName: string): ExternalBroadcaster | null {
  const lower = rawName.trim().toLowerCase();
  if (!lower) {
    return null;
  }
  if (lower.includes('league pass')) {
    return { name: 'NBA League Pass', scope: 'streaming' };
  }
  if (lower.includes('espn') || lower === 'abc' || lower.includes('disney')) {
    return { name: 'ESPN / Disney+', scope: 'national' };
  }
  if (lower.includes('prime video') || lower.includes('amazon')) {
    return { name: 'Prime Video', scope: 'streaming' };
  }
  if (
    lower === 'tnt' ||
    lower.includes('tnt ') ||
    lower.includes('trutv') ||
    lower === 'max'
  ) {
    return { name: 'TNT / Max', scope: 'national' };
  }
  return null;
}

export function mapBroadcasters(
  broadcasts?: Array<{ market?: string; names?: string[] }>,
): ExternalBroadcaster[] {
  if (!broadcasts) {
    return [];
  }
  const seen = new Set<string>();
  const result: ExternalBroadcaster[] = [];
  for (const item of broadcasts) {
    for (const name of item.names ?? []) {
      const mapped = mapArgentinaBroadcaster(name);
      if (!mapped || seen.has(mapped.name)) {
        continue;
      }
      seen.add(mapped.name);
      result.push(mapped);
    }
  }
  if (result.length === 0 && broadcasts.length > 0) {
    result.push({ name: 'NBA League Pass', scope: 'streaming' });
  }
  return result;
}

export function parseSplitRecord(displayValue?: string): {
  wins: number;
  losses: number;
} {
  if (!displayValue) {
    return { wins: 0, losses: 0 };
  }
  const [w, l] = displayValue.split('-').map(Number);
  return {
    wins: Number.isFinite(w) ? w : 0,
    losses: Number.isFinite(l) ? l : 0,
  };
}

export function formatFeetInchesToMeters(raw?: string): string | null {
  if (!raw) {
    return null;
  }
  const match = /(\d+)'\s*(\d+)"?/.exec(raw);
  if (!match) {
    return raw;
  }
  const feet = Number(match[1]);
  const inches = Number(match[2]);
  const meters = (feet * 12 + inches) * 0.0254;
  return `${meters.toFixed(2)} m`;
}

export function splitFullName(fullName?: string): {
  firstName: string;
  lastName: string;
} {
  const parts = (fullName ?? '').trim().split(/\s+/);
  const firstName = parts[0] ?? '';
  const lastName = parts.slice(1).join(' ');
  return { firstName, lastName };
}

export function mapScoreboardPayload(
  payload: EspnScoreboardPayload,
): ExternalGameSnapshot[] {
  const games: ExternalGameSnapshot[] = [];
  for (const event of payload.events) {
    const comp = event.competitions[0];
    if (!comp) {
      continue;
    }
    const home = comp.competitors.find((c) => c.homeAway === 'home');
    const away = comp.competitors.find((c) => c.homeAway === 'away');
    if (!home || !away) {
      continue;
    }

    const status = mapEspnState(comp.status.type.state);
    const homePeriods = home.linescores?.map((l) => l.value) ?? [];
    const awayPeriods = away.linescores?.map((l) => l.value) ?? [];

    games.push({
      externalId: event.id,
      homeTeamAbbreviation: normalizeAbbr(home.team.abbreviation),
      awayTeamAbbreviation: normalizeAbbr(away.team.abbreviation),
      status,
      period: status === 'scheduled' ? null : (comp.status.period ?? null),
      clock: status === 'live' ? (comp.status.displayClock ?? null) : null,
      homeScore: status === 'scheduled' ? null : Number(home.score ?? 0),
      awayScore: status === 'scheduled' ? null : Number(away.score ?? 0),
      quarterScores:
        homePeriods.length > 0 && awayPeriods.length > 0
          ? { home: homePeriods, away: awayPeriods }
          : null,
      scheduledAt: new Date(event.date),
      broadcasters: mapBroadcasters(comp.broadcasts),
    });
  }
  return games;
}

export function mapStandingsPayload(
  payload: EspnStandingsPayload,
): ExternalTeamStanding[] {
  const result: ExternalTeamStanding[] = [];
  for (const conf of payload.children) {
    const conference: Conference = conf.name.toLowerCase().includes('east')
      ? 'East'
      : 'West';

    for (const entry of conf.standings.entries) {
      const statByName = new Map(entry.stats.map((s) => [s.name, s]));
      const wins = Math.trunc(statByName.get('wins')?.value ?? 0);
      const losses = Math.trunc(statByName.get('losses')?.value ?? 0);
      const home = parseSplitRecord(statByName.get('Home')?.displayValue);
      const away = parseSplitRecord(statByName.get('Road')?.displayValue);
      const lastTen = statByName.get('Last Ten Games')?.displayValue ?? '0-0';
      const streak = statByName.get('streak')?.displayValue ?? '—';
      const avgPointsAgainst = statByName.get('avgPointsAgainst')?.value;

      result.push({
        teamAbbreviation: normalizeAbbr(entry.team.abbreviation),
        conference,
        wins,
        losses,
        homeWins: home.wins,
        homeLosses: home.losses,
        awayWins: away.wins,
        awayLosses: away.losses,
        lastTen,
        streak,
        oppg:
          typeof avgPointsAgainst === 'number' &&
          Number.isFinite(avgPointsAgainst)
            ? roundStat(avgPointsAgainst)
            : undefined,
        isNbaCupWinner: false,
      });
    }
  }
  return result;
}

export function mapRosterPayload(payload: EspnRosterPayload): ExternalTeamRoster {
  const firstCoach = payload.coach?.[0];
  const headCoach =
    firstCoach?.firstName || firstCoach?.lastName
      ? `${firstCoach.firstName ?? ''} ${firstCoach.lastName ?? ''}`.trim()
      : null;

  const players: ExternalRosterPlayer[] = payload.athletes.map((athlete) => {
    const fallbackName = splitFullName(athlete.fullName);
    const firstName = athlete.firstName?.trim() || fallbackName.firstName;
    const lastName = athlete.lastName?.trim() || fallbackName.lastName;
    const jerseyParsed = athlete.jersey ? Number(athlete.jersey) : NaN;

    const birthPlaceParts = [
      athlete.birthPlace?.city?.trim(),
      athlete.birthPlace?.state?.trim(),
      athlete.birthPlace?.country?.trim(),
    ].filter((part): part is string => Boolean(part));

    const weightMatch = athlete.displayWeight?.match(/(\d+)/);
    const weightKg = weightMatch
      ? `${Math.round(Number(weightMatch[1]) * 0.453592)} kg`
      : null;

    return {
      externalId: athlete.id,
      firstName,
      lastName,
      position: athlete.position?.abbreviation ?? null,
      jerseyNumber: Number.isInteger(jerseyParsed) ? jerseyParsed : null,
      birthDate: athlete.dateOfBirth ? athlete.dateOfBirth.slice(0, 10) : null,
      height: formatFeetInchesToMeters(athlete.displayHeight),
      photoUrl: athlete.headshot?.href ?? null,
      birthPlace:
        birthPlaceParts.length > 0 ? birthPlaceParts.join(', ') : null,
      nationality: athlete.birthPlace?.country?.trim() || null,
      weight: weightKg,
      draftYear: athlete.draft?.year ?? null,
      draftRound: athlete.draft?.round ?? null,
      draftPick: athlete.draft?.selection ?? null,
      draftTeam:
        athlete.draft?.team?.displayName?.trim() ||
        athlete.draft?.team?.abbreviation?.trim() ||
        null,
      college: athlete.college?.name?.trim() || null,
      experienceYears: athlete.experience?.years ?? null,
    };
  });

  return { headCoach, players };
}

export function mapSchedulePayload(
  payload: EspnSchedulePayload,
  limit: number,
): ExternalGameSnapshot[] {
  const completed: ExternalGameSnapshot[] = [];
  for (const event of payload.events) {
    const comp = event.competitions[0];
    if (!comp) {
      continue;
    }
    const isFinal =
      comp.status.type.completed === true ||
      mapEspnState(comp.status.type.state) === 'final';
    if (!isFinal) {
      continue;
    }
    const home = comp.competitors.find((c) => c.homeAway === 'home');
    const away = comp.competitors.find((c) => c.homeAway === 'away');
    if (
      !home ||
      !away ||
      home.score === undefined ||
      away.score === undefined
    ) {
      continue;
    }
    const homeScore =
      typeof home.score === 'string' ? Number(home.score) : home.score.value;
    const awayScore =
      typeof away.score === 'string' ? Number(away.score) : away.score.value;
    if (!Number.isFinite(homeScore) || !Number.isFinite(awayScore)) {
      continue;
    }

    completed.push({
      externalId: event.id,
      homeTeamAbbreviation: normalizeAbbr(home.team.abbreviation),
      awayTeamAbbreviation: normalizeAbbr(away.team.abbreviation),
      status: 'final',
      period: comp.status.period ?? 4,
      clock: null,
      homeScore,
      awayScore,
      quarterScores: null,
      scheduledAt: new Date(event.date),
      broadcasters: [],
    });
  }

  return completed
    .sort((a, b) => b.scheduledAt.getTime() - a.scheduledAt.getTime())
    .slice(0, limit);
}

export function mapGameBoxscorePayload(
  payload: EspnSummaryPayload,
): ExternalGameBoxscore | null {
  const rawTeams = payload.boxscore?.players ?? [];
  if (rawTeams.length === 0) {
    return null;
  }

  const teams = rawTeams.map((teamEntry) => {
    const statBlock = teamEntry.statistics[0];
    const keys = statBlock?.keys ?? [];
    const keyIndex = new Map(keys.map((key, idx) => [key, idx]));

    const players: ExternalBoxscorePlayerStat[] = [];
    for (const item of statBlock?.athletes ?? []) {
      if (item.didNotPlay || item.stats.length === 0) {
        continue;
      }
      const readStat = (key: string) => {
        const idx = keyIndex.get(key);
        return idx !== undefined ? item.stats[idx] : undefined;
      };
      const toInt = (key: string) => {
        const parsed = Number(readStat(key));
        return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
      };

      const fg = parseMadeAttempted(
        readStat('fieldGoalsMade-fieldGoalsAttempted'),
      );
      const fg3 = parseMadeAttempted(
        readStat('threePointFieldGoalsMade-threePointFieldGoalsAttempted'),
      );
      const ft = parseMadeAttempted(
        readStat('freeThrowsMade-freeThrowsAttempted'),
      );
      const { firstName, lastName } = splitFullName(
        item.athlete.displayName ?? item.athlete.shortName,
      );
      const jerseyParsed = item.athlete.jersey
        ? Number(item.athlete.jersey)
        : NaN;

      players.push({
        externalId: item.athlete.id,
        firstName,
        lastName,
        position: item.athlete.position?.abbreviation ?? null,
        jerseyNumber: Number.isInteger(jerseyParsed) ? jerseyParsed : null,
        photoUrl: item.athlete.headshot?.href ?? null,
        started: Boolean(item.starter),
        minutes: parseMinutesString(readStat('minutes')),
        points: toInt('points'),
        rebounds: toInt('rebounds'),
        assists: toInt('assists'),
        steals: toInt('steals'),
        blocks: toInt('blocks'),
        turnovers: toInt('turnovers'),
        fgMade: fg.made,
        fgAttempted: fg.attempted,
        fg3Made: fg3.made,
        fg3Attempted: fg3.attempted,
        ftMade: ft.made,
        ftAttempted: ft.attempted,
        plusMinus: toInt('plusMinus'),
      });
    }

    return {
      teamAbbreviation: normalizeAbbr(teamEntry.team.abbreviation),
      players,
    };
  });

  return { teams };
}

export function mapLeadersPayload(
  payload: EspnLeadersPayload,
): ExternalLeagueLeader[] {
  const categoryIndexes = new Map<string, Map<string, number>>();
  for (const cat of payload.categories) {
    categoryIndexes.set(
      cat.name,
      new Map(cat.names.map((name, idx) => [name, idx])),
    );
  }

  return payload.athletes.map((entry) => {
    const catValues = new Map(entry.categories.map((c) => [c.name, c.values]));
    const readVal = (catName: string, statName: string): number => {
      const idx = categoryIndexes.get(catName)?.get(statName);
      if (idx === undefined) {
        return 0;
      }
      const val = catValues.get(catName)?.[idx];
      return typeof val === 'number' && Number.isFinite(val) ? val : 0;
    };

    const { firstName, lastName } = splitFullName(entry.athlete.displayName);
    const spg = roundStat(readVal('defensive', 'avgSteals'));
    const bpg = roundStat(readVal('defensive', 'avgBlocks'));

    return {
      externalId: entry.athlete.id,
      firstName,
      lastName,
      position: entry.athlete.position?.abbreviation ?? null,
      photoUrl: entry.athlete.headshot?.href ?? null,
      teamAbbreviation: normalizeAbbr(entry.athlete.teamShortName ?? ''),
      gamesPlayed: Math.trunc(readVal('general', 'gamesPlayed')),
      ppg: roundStat(readVal('offensive', 'avgPoints')),
      rpg: roundStat(readVal('general', 'avgRebounds')),
      apg: roundStat(readVal('offensive', 'avgAssists')),
      spg,
      bpg,
      stocks: roundStat(computeStocks(spg, bpg)),
      fgPct: roundStat(readVal('offensive', 'fieldGoalPct')),
      fg3Pct: roundStat(readVal('offensive', 'threePointFieldGoalPct')),
    };
  });
}

export function mapAthleteOverviewPayload(
  payload: EspnAthleteOverviewPayload,
): ExternalPlayerSeasonStats | null {
  const now = new Date();
  const seasonStartYear =
    now.getUTCMonth() >= 9 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
  const currentSeasonStart = Date.UTC(seasonStartYear, 9, 1);

  const rawEvents = Object.values(payload.gameLog?.events ?? {});
  const eventTimestamps = rawEvents
    .map((ev) => (ev.gameDate ? Date.parse(ev.gameDate) : NaN))
    .filter((ts) => Number.isFinite(ts));

  if (
    eventTimestamps.length > 0 &&
    Math.max(...eventTimestamps) < currentSeasonStart
  ) {
    return null;
  }

  const labels = payload.statistics?.labels ?? [];
  const splits = payload.statistics?.splits ?? [];
  const regular =
    splits.find((s) => s.displayName?.toLowerCase().includes('regular')) ??
    splits[0];
  if (!regular || labels.length === 0) {
    return null;
  }

  const idxMap = new Map(
    labels.map((label, idx) => [label.toUpperCase(), idx]),
  );
  const readNum = (label: string): number => {
    const idx = idxMap.get(label.toUpperCase());
    if (idx === undefined) {
      return 0;
    }
    const parsed = Number(regular.stats[idx]);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const spg = roundStat(readNum('STL'));
  const bpg = roundStat(readNum('BLK'));

  const recentGames: ExternalPlayerRecentGame[] = [];
  const logStat = payload.gameLog?.statistics?.[0];
  const logEventsMap = payload.gameLog?.events ?? {};
  const logKeys = logStat?.names ?? logStat?.labels ?? [];
  const logIdx = new Map(logKeys.map((k, i) => [k.toLowerCase(), i]));

  for (const entry of logStat?.events ?? []) {
    const meta = logEventsMap[entry.eventId];
    if (!meta?.gameDate) {
      continue;
    }
    const readLog = (keys: string[]): number => {
      for (const key of keys) {
        const idx = logIdx.get(key.toLowerCase());
        if (idx !== undefined) {
          const parsed = Number(entry.stats[idx]);
          if (Number.isFinite(parsed)) {
            return parsed;
          }
        }
      }
      return 0;
    };
    const steals = Math.trunc(readLog(['steals', 'stl']));
    const blocks = Math.trunc(readLog(['blocks', 'blk']));
    recentGames.push({
      externalGameId: entry.eventId,
      scheduledAt: meta.gameDate,
      isHome: meta.atVs !== '@',
      opponentAbbreviation: normalizeAbbr(meta.opponent?.abbreviation ?? ''),
      opponentName: meta.opponent?.displayName ?? 'Rival',
      opponentLogoUrl: meta.opponent?.logo ?? null,
      minutes: Math.trunc(readLog(['minutes', 'min'])),
      points: Math.trunc(readLog(['points', 'pts'])),
      rebounds: Math.trunc(readLog(['totalRebounds', 'rebounds', 'reb'])),
      assists: Math.trunc(readLog(['assists', 'ast'])),
      steals,
      blocks,
      stocks: computeStocks(steals, blocks),
    });
  }

  return {
    gamesPlayed: Math.trunc(readNum('GP')),
    mpg: roundStat(readNum('MIN')),
    ppg: roundStat(readNum('PTS')),
    rpg: roundStat(readNum('REB')),
    apg: roundStat(readNum('AST')),
    spg,
    bpg,
    stocks: roundStat(computeStocks(spg, bpg)),
    tpg: roundStat(readNum('TO')),
    fgPct: roundStat(readNum('FG%')),
    fg3Pct: roundStat(readNum('3P%')),
    ftPct: roundStat(readNum('FT%')),
    recentGames,
  };
}

export function mapTeamStatsPayload(
  payload: EspnTeamStatsPayload,
): ExternalTeamSeasonStats | null {
  const categories = payload.results?.stats?.categories ?? [];
  if (categories.length === 0) {
    return null;
  }

  const statMap = new Map<string, number>();
  for (const category of categories) {
    for (const stat of category.stats) {
      if (Number.isFinite(stat.value)) {
        statMap.set(stat.name, stat.value);
      }
    }
  }

  const ppg = roundStat(statMap.get('avgPoints') ?? 0);
  const spg = roundStat(statMap.get('avgSteals') ?? 0);
  const bpg = roundStat(statMap.get('avgBlocks') ?? 0);
  const fga = statMap.get('avgFieldGoalsAttempted') ?? 0;
  const fta = statMap.get('avgFreeThrowsAttempted') ?? 0;
  const orb = statMap.get('avgOffensiveRebounds') ?? 0;
  const tov = statMap.get('avgTurnovers') ?? 0;
  const rawPace = fga + 0.44 * fta - orb + tov;
  const pace = rawPace > 0 ? roundStat(rawPace) : 0;
  const ortg = rawPace > 0 ? roundStat((ppg / rawPace) * 100) : 0;

  return {
    gamesPlayed: Math.trunc(statMap.get('gamesPlayed') ?? 0),
    ppg,
    oppg: 0,
    ortg,
    drtg: 0,
    netRtg: 0,
    pace,
    rpg: roundStat(statMap.get('avgRebounds') ?? 0),
    apg: roundStat(statMap.get('avgAssists') ?? 0),
    spg,
    bpg,
    stocks: roundStat(computeStocks(spg, bpg)),
    fgPct: roundStat(statMap.get('fieldGoalPct') ?? 0),
    fg3Pct: roundStat(statMap.get('threePointPct') ?? 0),
    ftPct: roundStat(statMap.get('freeThrowPct') ?? 0),
  };
}

export function mapGameRecordsPayload(
  payload: EspnGameRecordsPayload,
): ExternalGameTeamRecords | null {
  const competitors = payload.header?.competitions?.[0]?.competitors ?? [];
  if (competitors.length === 0) {
    return null;
  }

  const extractRecord = (side: 'home' | 'away'): string | null => {
    const comp = competitors.find((c) => c.homeAway === side);
    const total =
      comp?.record?.find((r) => r.type === 'total') ?? comp?.record?.[0];
    return total?.displayValue ?? total?.summary ?? null;
  };

  return {
    homeRecord: extractRecord('home'),
    awayRecord: extractRecord('away'),
  };
}
