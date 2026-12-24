import type { PlayerEra } from '../db/schema';
import type {
  AwardEntryDto,
  PlayerChampionshipAppearanceDto,
  RetiredJerseyDto,
} from './history';

export interface ListPlayersFilters {
  teamId?: number;
  search?: string;
  page: number;
  limit: number;
}

export interface PlayerTeamDto {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  logoUrl: string | null;
}

export interface PlayerDto {
  id: number;
  firstName: string;
  lastName: string;
  position: string | null;
  jerseyNumber: number | null;
  photoUrl: string | null;
  birthDate?: string | null;
  height?: string | null;
  birthPlace?: string | null;
  nationality?: string | null;
  weight?: string | null;
  wingspan?: string | null;
  draftYear?: number | null;
  draftRound?: number | null;
  draftPick?: number | null;
  draftTeam?: string | null;
  college?: string | null;
  experienceYears?: number | null;
  shoots?: string | null;
  isActive?: boolean;
  era?: PlayerEra;
  team: PlayerTeamDto | null;
}

export interface PaginatedPlayersDto {
  items: PlayerDto[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PlayerAwardCountDto {
  awardType: AwardEntryDto['awardType'];
  count: number;
  years: number[];
}

export interface PlayerAwardsDto {
  playerId: number;
  totalAwards: number;
  summary: PlayerAwardCountDto[];
  awards: AwardEntryDto[];
}

export interface PlayerTenureDto {
  teamId: number;
  team: PlayerTeamDto;
  jerseyNumber: number | null;
  joinedAt: string;
  leftAt: string | null;
  isCurrent: boolean;
}

export interface PlayerSeasonTeamStatsDto {
  seasonLabel: string;
  team: PlayerTeamDto | null;
  gamesPlayed: number;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  stocks: number;
  fgPct: number;
  fg3Pct: number;
}

export interface PlayerHistoricalStintDto {
  team: PlayerTeamDto | null;
  league: 'NBA' | 'ABA';
  startYear: number;
  endYear: number;
  awardsCount: number;
  championshipsCount: number;
  highlights: string[];
}

export interface PlayerTrajectoryDto {
  playerId: number;
  tenures: PlayerTenureDto[];
  seasonStats: PlayerSeasonTeamStatsDto[];
  historicalStints: PlayerHistoricalStintDto[];
  retiredJerseys: RetiredJerseyDto[];
  championshipAppearances: PlayerChampionshipAppearanceDto[];
}
