import {
  standingRepository,
  type StandingRepository,
  type StandingTeamRecord,
} from '../repositories/standing-repository';
import type { StandingsDto, TeamStandingDto } from '../types/standing';

const NBA_CUP_WINNER_ABBR = 'BOS';

interface MutableStanding {
  team: StandingTeamRecord;
  played: number;
  wins: number;
  losses: number;
  homeWins: number;
  homeLosses: number;
  awayWins: number;
  awayLosses: number;
  pointDiff: number;
}

interface RankedCandidate {
  dto: TeamStandingDto;
  pointDiff: number;
}

function compareStandings(a: RankedCandidate, b: RankedCandidate): number {
  if (b.dto.winPct !== a.dto.winPct) {
    return b.dto.winPct - a.dto.winPct;
  }
  if (b.dto.wins !== a.dto.wins) {
    return b.dto.wins - a.dto.wins;
  }
  if (b.pointDiff !== a.pointDiff) {
    return b.pointDiff - a.pointDiff;
  }
  return a.dto.city.localeCompare(b.dto.city);
}

function toConferenceList(entries: MutableStanding[]): TeamStandingDto[] {
  const candidates: RankedCandidate[] = entries.map((entry) => {
    const winPct = entry.played === 0 ? 0 : Number((entry.wins / entry.played).toFixed(3));
    return {
      pointDiff: entry.pointDiff,
      dto: {
        rank: 0,
        teamId: entry.team.id,
        name: entry.team.name,
        abbreviation: entry.team.abbreviation,
        city: entry.team.city,
        conference: entry.team.conference,
        division: entry.team.division,
        logoUrl: entry.team.logoUrl,
        played: entry.played,
        wins: entry.wins,
        losses: entry.losses,
        winPct,
        gamesBehind: 0,
        homeRecord: `${entry.homeWins}-${entry.homeLosses}`,
        awayRecord: `${entry.awayWins}-${entry.awayLosses}`,
        isNbaCupWinner: entry.team.abbreviation === NBA_CUP_WINNER_ABBR,
      },
    };
  });

  candidates.sort(compareStandings);
  const leader = candidates[0]?.dto;

  return candidates.map((item, index) => {
    const gamesBehind = leader
      ? Math.max(0, (leader.wins - item.dto.wins + (item.dto.losses - leader.losses)) / 2)
      : 0;
    return {
      ...item.dto,
      rank: index + 1,
      gamesBehind,
    };
  });
}

export async function getStandings(
  repository: StandingRepository = standingRepository,
): Promise<StandingsDto> {
  const [teams, games] = await Promise.all([repository.findTeams(), repository.findFinalGames()]);

  const table = new Map<number, MutableStanding>();
  for (const team of teams) {
    table.set(team.id, {
      team,
      played: 0,
      wins: 0,
      losses: 0,
      homeWins: 0,
      homeLosses: 0,
      awayWins: 0,
      awayLosses: 0,
      pointDiff: 0,
    });
  }

  for (const game of games) {
    const home = table.get(game.homeTeamId);
    const away = table.get(game.awayTeamId);
    if (!home || !away) {
      continue;
    }

    home.played += 1;
    away.played += 1;
    home.pointDiff += game.homeScore - game.awayScore;
    away.pointDiff += game.awayScore - game.homeScore;

    if (game.homeScore > game.awayScore) {
      home.wins += 1;
      home.homeWins += 1;
      away.losses += 1;
      away.awayLosses += 1;
    } else if (game.awayScore > game.homeScore) {
      away.wins += 1;
      away.awayWins += 1;
      home.losses += 1;
      home.homeLosses += 1;
    }
  }

  const allEntries = Array.from(table.values());
  return {
    east: toConferenceList(allEntries.filter((entry) => entry.team.conference === 'East')),
    west: toConferenceList(allEntries.filter((entry) => entry.team.conference === 'West')),
  };
}
