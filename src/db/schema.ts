import type { Generated, Insertable, Selectable, Updateable } from 'kysely';

export type Conference = 'East' | 'West';
export type GameStatus = 'scheduled' | 'live' | 'final';
export type PlayerEra = 'NBA' | 'ABA' | 'BOTH';
export type ChampionshipLeague = 'NBA' | 'ABA';
export type OriginLeague = 'BAA' | 'NBA' | 'ABA' | 'NBL';
export type LineupPosition = 'PG' | 'SG' | 'SF' | 'PF' | 'C';
export type AwardType =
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

export interface QuarterScores {
  home: number[];
  away: number[];
}

export interface BroadcasterInfo {
  name: string;
  scope: 'national' | 'local' | 'streaming';
  url?: string;
}

export interface LeaguesTable {
  id: Generated<number>;
  slug: string;
  name: string;
  quarterMinutes: Generated<number>;
  createdAt: Generated<Date>;
}

export interface SeasonsTable {
  id: Generated<number>;
  leagueId: number;
  label: string;
  isActive: Generated<boolean>;
  createdAt: Generated<Date>;
}

export interface TeamsTable {
  id: Generated<number>;
  leagueId: number | null;
  name: string;
  abbreviation: string;
  city: string;
  conference: Conference;
  division: string;
  foundedYear: number | null;
  arena: string | null;
  arenaImageUrl: string | null;
  nickname: string | null;
  headCoach: string | null;
  arenaCapacity: number | null;
  arenaOpenedYear: number | null;
  arenaAddress: string | null;
  latitude: number | null;
  longitude: number | null;
  isNbaCupWinner: Generated<boolean>;
  primaryColor: string | null;
  secondaryColor: string | null;
  logoUrl: string | null;
  championships: Generated<number>;
  createdAt: Generated<Date>;
}

export interface PlayersTable {
  id: Generated<number>;
  externalId: string | null;
  firstName: string;
  lastName: string;
  teamId: number | null;
  position: string | null;
  jerseyNumber: number | null;
  birthDate: string | null;
  height: string | null;
  birthPlace: string | null;
  nationality: string | null;
  weight: string | null;
  wingspan: string | null;
  draftYear: number | null;
  draftRound: number | null;
  draftPick: number | null;
  draftTeam: string | null;
  college: string | null;
  experienceYears: number | null;
  shoots: string | null;
  photoUrl: string | null;
  isActive: Generated<boolean>;
  era: Generated<PlayerEra>;
  createdAt: Generated<Date>;
}

export interface GamesTable {
  id: Generated<number>;
  externalId: string | null;
  seasonId: number | null;
  homeTeamId: number;
  awayTeamId: number;
  homeScore: number | null;
  awayScore: number | null;
  status: Generated<GameStatus>;
  period: number | null;
  clock: string | null;
  quarterScores: QuarterScores | null;
  broadcasters: Generated<BroadcasterInfo[]>;
  scheduledAt: Date;
  createdAt: Generated<Date>;
}

export interface PlayerStatsTable {
  id: Generated<number>;
  playerId: number;
  gameId: number;
  teamId: number | null;
  points: Generated<number>;
  rebounds: Generated<number>;
  assists: Generated<number>;
  steals: Generated<number>;
  blocks: Generated<number>;
  turnovers: Generated<number>;
  fgMade: Generated<number>;
  fgAttempted: Generated<number>;
  fg3Made: Generated<number>;
  fg3Attempted: Generated<number>;
  ftMade: Generated<number>;
  ftAttempted: Generated<number>;
  plusMinus: Generated<number>;
  started: Generated<boolean>;
  minutes: Generated<number>;
}

export interface TeamSeasonStatsTable {
  id: Generated<number>;
  teamId: number;
  seasonId: number;
  gamesPlayed: Generated<number>;
  wins: Generated<number>;
  losses: Generated<number>;
  ppg: Generated<number>;
  oppg: Generated<number>;
  rpg: Generated<number>;
  apg: Generated<number>;
  spg: Generated<number>;
  bpg: Generated<number>;
  tpg: Generated<number>;
  fgPct: Generated<number>;
  fg3Pct: Generated<number>;
  ftPct: Generated<number>;
  updatedAt: Generated<Date>;
}

export interface PlayerTeamTenuresTable {
  id: Generated<number>;
  playerId: number;
  teamId: number;
  jerseyNumber: number | null;
  position: string | null;
  isActive: Generated<boolean>;
  joinedAt: Generated<Date>;
  leftAt: Date | null;
}

export interface AwardsTable {
  id: Generated<number>;
  playerId: number;
  teamId: number | null;
  seasonId: number | null;
  awardType: AwardType;
  awardYear: number;
  inductionYear: number | null;
  notes: string | null;
  createdAt: Generated<Date>;
}

export interface HistoricalRecordsTable {
  id: Generated<number>;
  playerId: number | null;
  teamId: number | null;
  category: string;
  title: string;
  description: string;
  recordValue: string | null;
  recordYear: number | null;
  createdAt: Generated<Date>;
}

export interface ChampionshipRosterJson {
  starters: string[];
  bench: string[];
}

export interface ChampionshipsTable {
  id: Generated<number>;
  league: ChampionshipLeague;
  year: number;
  franchiseId: number | null;
  teamNameAtTime: string;
  runnerUpFranchiseId: number | null;
  runnerUpName: string;
  seriesScore: string;
  coachName: string | null;
  finalsMvpPlayerId: number | null;
  sixthManName: string | null;
  sixthManPlayerId: number | null;
  sixthManNotes: string | null;
  finalsMvpStats: string | null;
  roster: Generated<ChampionshipRosterJson>;
  createdAt: Generated<Date>;
}

export interface ChampionshipLineupsTable {
  id: Generated<number>;
  championshipId: number;
  playerId: number;
  position: LineupPosition;
  isFinalsMvp: Generated<boolean>;
}

export interface TeamHallOfFameTable {
  id: Generated<number>;
  teamId: number;
  playerId: number;
  inductionYear: number;
  roleSummary: string | null;
}

export interface DailyFactsTable {
  id: Generated<number>;
  month: number;
  day: number;
  year: number | null;
  league: PlayerEra;
  title: string;
  description: string;
  relatedTeamId: number | null;
  relatedPlayerId: number | null;
}

export interface TeamHistoryProfilesTable {
  id: Generated<number>;
  teamId: number;
  foundedYear: number;
  originLeague: OriginLeague;
  previousNames: Generated<string[]>;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  rivals: Generated<string[]>;
  motto: string;
  historySummary: string;
  idiosyncrasy: string;
}

export interface HistoricalStoriesTable {
  id: Generated<number>;
  slug: string;
  title: string;
  category: string;
  era: string;
  league: PlayerEra;
  year: number | null;
  summary: string;
  bodyMarkdown: string;
  relatedTeamIds: Generated<number[]>;
  relatedPlayerIds: Generated<number[]>;
  featured: Generated<boolean>;
  createdAt: Generated<Date>;
}

export interface FranchiseRelocationsTable {
  id: Generated<number>;
  teamId: number;
  orderIndex: number;
  startYear: number;
  endYear: number | null;
  city: string;
  teamName: string;
  leagueAtTime: OriginLeague;
  arenaName: string | null;
  notes: string | null;
}

export interface FranchiseLogosTable {
  id: Generated<number>;
  teamId: number;
  startYear: number;
  endYear: number | null;
  eraLabel: string;
  logoUrl: string;
  description: string;
}

export interface RetiredJerseysTable {
  id: Generated<number>;
  teamId: number;
  jerseyNumber: string;
  honoreeName: string;
  playerId: number | null;
  retiredYear: number | null;
  role: 'PLAYER' | 'COACH' | 'EXECUTIVE' | 'BROADCASTER' | 'LEAGUE_WIDE';
  notes: string | null;
}

export interface FranchiseRivalriesTable {
  id: Generated<number>;
  slug: string;
  firstTeamId: number;
  secondTeamId: number;
  title: string;
  eraPeak: string;
  playoffSeriesCount: number;
  summary: string;
  signatureMoment: string;
}

export interface IconicSquadStarter {
  position: LineupPosition;
  playerName: string;
  playerKey: string | null;
}

export interface IconicSquadsTable {
  id: Generated<number>;
  slug: string;
  teamId: number | null;
  league: ChampionshipLeague;
  seasonLabel: string;
  year: number;
  era: string;
  nickname: string;
  teamNameAtTime: string;
  regularSeasonRecord: string;
  playoffResult: string;
  wonChampionship: Generated<boolean>;
  coachName: string;
  startingLineup: Generated<IconicSquadStarter[]>;
  sixthMan: string | null;
  legacySummary: string;
  signatureMoment: string;
  featured: Generated<boolean>;
  createdAt: Generated<Date>;
}

export interface FranchiseLegendsTable {
  id: Generated<number>;
  teamId: number;
  playerId: number;
  rank: number;
  yearsWithTeam: string;
  statsSummary: string;
  achievements: Generated<string[]>;
  bioSummary: string;
  createdAt: Generated<Date>;
}

export interface Database {
  leagues: LeaguesTable;
  seasons: SeasonsTable;
  teams: TeamsTable;
  players: PlayersTable;
  playerTeamTenures: PlayerTeamTenuresTable;
  games: GamesTable;
  playerStats: PlayerStatsTable;
  teamSeasonStats: TeamSeasonStatsTable;
  awards: AwardsTable;
  historicalRecords: HistoricalRecordsTable;
  championships: ChampionshipsTable;
  championshipLineups: ChampionshipLineupsTable;
  teamHallOfFame: TeamHallOfFameTable;
  dailyFacts: DailyFactsTable;
  teamHistoryProfiles: TeamHistoryProfilesTable;
  historicalStories: HistoricalStoriesTable;
  franchiseRelocations: FranchiseRelocationsTable;
  franchiseLogos: FranchiseLogosTable;
  retiredJerseys: RetiredJerseysTable;
  franchiseRivalries: FranchiseRivalriesTable;
  iconicSquads: IconicSquadsTable;
  franchiseLegends: FranchiseLegendsTable;
}

export type LeagueRow = Selectable<LeaguesTable>;
export type NewLeague = Insertable<LeaguesTable>;
export type LeagueUpdate = Updateable<LeaguesTable>;

export type SeasonRow = Selectable<SeasonsTable>;
export type NewSeason = Insertable<SeasonsTable>;
export type SeasonUpdate = Updateable<SeasonsTable>;

export type TeamRow = Selectable<TeamsTable>;
export type NewTeam = Insertable<TeamsTable>;
export type TeamUpdate = Updateable<TeamsTable>;

export type PlayerRow = Selectable<PlayersTable>;
export type NewPlayer = Insertable<PlayersTable>;
export type PlayerUpdate = Updateable<PlayersTable>;

export type GameRow = Selectable<GamesTable>;
export type NewGame = Insertable<GamesTable>;
export type GameUpdate = Updateable<GamesTable>;

export type PlayerStatsRow = Selectable<PlayerStatsTable>;
export type NewPlayerStats = Insertable<PlayerStatsTable>;
export type PlayerStatsUpdate = Updateable<PlayerStatsTable>;
