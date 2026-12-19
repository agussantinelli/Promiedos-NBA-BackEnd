import type { Generated, Insertable, Selectable, Updateable } from 'kysely';

export type Conference = 'East' | 'West';
export type GameStatus = 'scheduled' | 'live' | 'final';

export interface TeamsTable {
  id: Generated<number>;
  name: string;
  abbreviation: string;
  city: string;
  conference: Conference;
  division: string;
  createdAt: Generated<Date>;
}

export interface PlayersTable {
  id: Generated<number>;
  firstName: string;
  lastName: string;
  teamId: number | null;
  position: string | null;
  jerseyNumber: number | null;
  createdAt: Generated<Date>;
}

export interface GamesTable {
  id: Generated<number>;
  homeTeamId: number;
  awayTeamId: number;
  homeScore: number | null;
  awayScore: number | null;
  status: Generated<GameStatus>;
  scheduledAt: Date;
  createdAt: Generated<Date>;
}

export interface PlayerStatsTable {
  id: Generated<number>;
  playerId: number;
  gameId: number;
  points: Generated<number>;
  rebounds: Generated<number>;
  assists: Generated<number>;
  steals: Generated<number>;
  blocks: Generated<number>;
  minutes: Generated<number>;
}

export interface Database {
  teams: TeamsTable;
  players: PlayersTable;
  games: GamesTable;
  playerStats: PlayerStatsTable;
}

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
