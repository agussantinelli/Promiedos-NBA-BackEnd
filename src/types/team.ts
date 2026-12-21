import type { Conference } from '../db/schema';

export interface ListTeamsFilters {
  conference?: Conference;
  division?: string;
}

export interface TeamSummaryDto {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  conference: Conference;
  division: string;
  logoUrl: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  championships: number;
}

export interface TeamDetailDto extends TeamSummaryDto {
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
  isNbaCupWinner: boolean;
}

export interface TeamRecentGameOpponentDto {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
}

export interface TeamRecentGameDto {
  gameId: number;
  scheduledAt: string;
  isHome: boolean;
  opponent: TeamRecentGameOpponentDto;
  teamScore: number;
  opponentScore: number;
  result: 'W' | 'L';
}

export interface TeamRosterPlayerDto {
  id: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  birthDate: string | null;
  height: string | null;
  photoUrl: string | null;
}

export interface TeamRosterDto {
  headCoach: string | null;
  players: TeamRosterPlayerDto[];
}
