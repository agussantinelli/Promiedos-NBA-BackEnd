import type { Generated, Insertable, Selectable, Updateable } from 'kysely';

export type Conference = 'East' | 'West';
export type GameStatus = 'scheduled' | 'live' | 'final';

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
  photoUrl: string | null;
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

export interface Database {
  leagues: LeaguesTable;
  seasons: SeasonsTable;
  teams: TeamsTable;
  players: PlayersTable;
  playerTeamTenures: PlayerTeamTenuresTable;
  games: GamesTable;
  playerStats: PlayerStatsTable;
  teamSeasonStats: TeamSeasonStatsTable;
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
