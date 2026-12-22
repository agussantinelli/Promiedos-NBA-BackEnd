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
