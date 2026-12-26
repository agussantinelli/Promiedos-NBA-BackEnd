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
  sixthManName: string | null;
  sixthManPlayerId: number | null;
  sixthManNotes: string | null;
  finalsMvpStats: string | null;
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

export interface FranchiseRelocationDto {
  id: number;
  orderIndex: number;
  startYear: number;
  endYear: number | null;
  city: string;
  teamName: string;
  leagueAtTime: HistoryOriginLeague;
  arenaName: string | null;
  notes: string | null;
}

export interface FranchiseLogoEraDto {
  id: number;
  startYear: number;
  endYear: number | null;
  eraLabel: string;
  logoUrl: string;
  description: string;
}

export interface RetiredJerseyDto {
  id: number;
  jerseyNumber: string;
  honoreeName: string;
  playerId: number | null;
  retiredYear: number | null;
  role: 'PLAYER' | 'COACH' | 'EXECUTIVE' | 'BROADCASTER' | 'LEAGUE_WIDE';
  notes: string | null;
  team: HistoryTeamRefDto | null;
}

export interface FranchiseRivalryDto {
  id: number;
  slug: string;
  title: string;
  eraPeak: string;
  playoffSeriesCount: number;
  summary: string;
  signatureMoment: string;
  opponent: HistoryTeamRefDto;
}

export interface TeamHistoryDto {
  profile: TeamHistoryProfileDto | null;
  championships: ChampionshipDto[];
  finalsAppearances: ChampionshipDto[];
  hallOfFame: TeamHallOfFameDto[];
  relocations: FranchiseRelocationDto[];
  historicalLogos: FranchiseLogoEraDto[];
  retiredJerseys: RetiredJerseyDto[];
  rivalries: FranchiseRivalryDto[];
}

export interface HistoricalRecordDto {
  id: number;
  category: string;
  title: string;
  description: string;
  recordValue: string | null;
  recordYear: number | null;
  team: HistoryTeamRefDto | null;
}

export interface PlayerChampionshipAppearanceDto {
  championshipId: number;
  league: HistoryChampionshipLeague;
  year: number;
  teamNameAtTime: string;
  franchiseAbbreviation: string | null;
  franchiseLogoUrl: string | null;
  runnerUpName: string;
  seriesScore: string;
  role: 'STARTER' | 'SIXTH_MAN';
  position: HistoryLineupPosition | null;
  isFinalsMvp: boolean;
}

export interface PlayerHistoryDto {
  playerId: number;
  isActive: boolean;
  era: HistoryPlayerEra;
  awards: AwardEntryDto[];
  records: HistoricalRecordDto[];
  retiredJerseys: RetiredJerseyDto[];
  championshipAppearances: PlayerChampionshipAppearanceDto[];
}

export type HistoryStoryCategory =
  | 'FUSION_ABA'
  | 'RIVALIDADES_Y_DINASTIAS'
  | 'TRASPASOS_Y_VETOS'
  | 'IMPACTO_CULTURAL_Y_JUSTICIA'
  | 'REGLAS_E_HITOS'
  | 'SELECCIONES_Y_JJOO'
  | 'HAZANAS_Y_CURIOSIDADES';

export interface HistoryPlayerRefDto {
  id: number;
  firstName: string;
  lastName: string;
  position: string | null;
  photoUrl: string | null;
}

export interface HistoricalStoryDto {
  id: number;
  slug: string;
  title: string;
  category: string;
  era: string;
  league: HistoryPlayerEra;
  year: number | null;
  summary: string;
  bodyMarkdown: string;
  relatedTeamIds: number[];
  relatedTeams: HistoryTeamRefDto[];
  relatedPlayerIds: number[];
  relatedPlayers: HistoryPlayerRefDto[];
  featured: boolean;
}

export interface StoriesFilter {
  category?: string;
  era?: string;
  teamId?: number;
  playerId?: number;
}

export interface IconicSquadStarterDto {
  position: HistoryLineupPosition;
  playerName: string;
  playerKey: string | null;
  playerId: number | null;
}

export interface IconicSquadDto {
  id: number;
  slug: string;
  team: HistoryTeamRefDto | null;
  league: HistoryChampionshipLeague;
  seasonLabel: string;
  year: number;
  era: string;
  nickname: string;
  teamNameAtTime: string;
  regularSeasonRecord: string;
  playoffResult: string;
  wonChampionship: boolean;
  coachName: string;
  startingLineup: IconicSquadStarterDto[];
  sixthMan: string | null;
  legacySummary: string;
  signatureMoment: string;
  featured: boolean;
}

export interface IconicSquadsFilter {
  era?: string;
  league?: HistoryChampionshipLeague;
  teamId?: number;
}

export interface FranchiseLegendDto {
  id: number;
  rank: number;
  playerId: number;
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  position: string | null;
  jerseyNumber: number | null;
  yearsWithTeam: string;
  statsSummary: string;
  achievements: string[];
  bioSummary: string;
}

export interface TeamLegendsResponseDto {
  team: HistoryTeamRefDto;
  bestPlayer: FranchiseLegendDto | null;
  topThree: FranchiseLegendDto[];
}
