export type HistoryLeagueFilter = 'all' | 'nba' | 'aba';
export type HistoryChampionshipLeague = 'NBA' | 'ABA';
export type HistoryLineupPosition = 'PG' | 'SG' | 'SF' | 'PF' | 'C';
export type HistoryPlayerEra = 'NBA' | 'ABA' | 'BOTH';
export type HistoryOriginLeague = 'BAA' | 'NBA' | 'ABA' | 'NBL';

export type HistoryAwardType =
  | 'MVP'
  | 'FMVP'
  | 'DPOY'
  | 'ROY'
  | '6MOY'
  | 'MIP'
  | 'ALL_NBA_1'
  | 'ALL_NBA_2'
  | 'ALL_NBA_3'
  | 'ALL_DEF_1'
  | 'ALL_DEF_2'
  | 'ALL_STAR'
  | 'ALL_ROOKIE_1'
  | 'ALL_ROOKIE_2'
  | 'RING_NBA'
  | 'RING_ABA'
  | 'HOF';

export interface HistoryTeamRefDto {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
}

export interface AwardEntryDto {
  id: number;
  playerId: number;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  team: HistoryTeamRefDto | null;
  awardType: HistoryAwardType;
  league: HistoryChampionshipLeague;
  awardYear: number;
  inductionYear: number | null;
  notes: string | null;
}

export interface ChampionshipLineupPlayerDto {
  playerId: number;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  position: HistoryLineupPosition;
  isFinalsMvp: boolean;
}

export interface ChampionshipMvpRefDto {
  playerId: number;
  firstName: string;
  lastName: string;
}

export interface ChampionshipDto {
  id: number;
  league: HistoryChampionshipLeague;
  year: number;
  franchiseId: number | null;
  teamNameAtTime: string;
  franchiseAbbreviation: string | null;
  franchiseLogoUrl: string | null;
  runnerUpFranchiseId: number | null;
  runnerUpName: string;
  seriesScore: string;
  coachName: string | null;
  finalsMvp: ChampionshipMvpRefDto | null;
  lineup: ChampionshipLineupPlayerDto[];
}

export interface PalmaresTitleYearDto {
  year: number;
  league: HistoryChampionshipLeague;
  teamNameAtTime: string;
}

export interface PalmaresEntryDto {
  franchiseId: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
  totalTitles: number;
  nbaTitles: number;
  abaTitles: number;
  years: PalmaresTitleYearDto[];
}

export interface TeamHallOfFameDto {
  id: number;
  playerId: number;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  inductionYear: number;
  roleSummary: string | null;
  era: HistoryPlayerEra;
}

export interface DailyFactDto {
  id: number;
  month: number;
  day: number;
  year: number | null;
  league: HistoryPlayerEra;
  title: string;
  description: string;
  relatedTeamId: number | null;
  relatedPlayerId: number | null;
}

export interface TeamHistoryProfileDto {
  teamId: number;
  foundedYear: number;
  originLeague: HistoryOriginLeague;
  previousNames: string[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  rivals: string[];
  motto: string;
  historySummary: string;
  idiosyncrasy: string;
}

export interface TeamHistoryDto {
  profile: TeamHistoryProfileDto | null;
  championships: ChampionshipDto[];
  finalsAppearances: ChampionshipDto[];
  hallOfFame: TeamHallOfFameDto[];
}
