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
}
