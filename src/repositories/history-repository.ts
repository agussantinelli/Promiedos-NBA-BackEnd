import type { Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type {
  AwardEntryDto,
  ChampionshipDto,
  DailyFactDto,
  FranchiseLegendDto,
  FranchiseLogoEraDto,
  FranchiseRelocationDto,
  FranchiseRivalryDto,
  HistoricalRecordDto,
  HistoricalStoryDto,
  HistoryAwardType,
  HistoryLeagueFilter,
  HistoryPlayerEra,
  IconicSquadDto,
  IconicSquadsFilter,
  PlayerChampionshipAppearanceDto,
  RetiredJerseyDto,
  StoriesFilter,
  TeamHallOfFameDto,
  TeamHistoryProfileDto,
} from '../types/history';
import { createHistoryAwardsRepository } from './history-awards-repository';
import { createHistoryFranchisesRepository } from './history-franchises-repository';
import { createHistoryStoriesRepository } from './history-stories-repository';

export interface HistoryRepository {
  findAwardsByTypes(awardTypes: HistoryAwardType[]): Promise<AwardEntryDto[]>;
  findAwardsByPlayerId(playerId: number): Promise<AwardEntryDto[]>;
  findPlayerEraStatus(
    playerId: number,
  ): Promise<{ isActive: boolean; era: HistoryPlayerEra } | null>;
  findHistoricalRecordsByPlayerId(
    playerId: number,
  ): Promise<HistoricalRecordDto[]>;
  findRetiredJerseysByPlayerId(playerId: number): Promise<RetiredJerseyDto[]>;
  findPlayerChampionshipAppearances(
    playerId: number,
  ): Promise<PlayerChampionshipAppearanceDto[]>;
  findChampionships(league: HistoryLeagueFilter): Promise<ChampionshipDto[]>;
  findChampionshipsByFranchise(
    teamId: number,
    role: 'champion' | 'runner_up',
  ): Promise<ChampionshipDto[]>;
  findTeamHistoryProfile(teamId: number): Promise<TeamHistoryProfileDto | null>;
  findTeamHallOfFame(teamId: number): Promise<TeamHallOfFameDto[]>;
  findTeamRelocations(teamId: number): Promise<FranchiseRelocationDto[]>;
  findTeamHistoricalLogos(teamId: number): Promise<FranchiseLogoEraDto[]>;
  findTeamRetiredJerseys(teamId: number): Promise<RetiredJerseyDto[]>;
  findTeamRivalries(teamId: number): Promise<FranchiseRivalryDto[]>;
  findDailyFact(
    month: number,
    day: number,
    dayOfYear: number,
  ): Promise<DailyFactDto | null>;
  findStories(filters?: StoriesFilter): Promise<HistoricalStoryDto[]>;
  findStoryBySlug(slug: string): Promise<HistoricalStoryDto | null>;
  findIconicSquads(filters?: IconicSquadsFilter): Promise<IconicSquadDto[]>;
  findFranchiseLegendsByTeamId(teamId: number): Promise<FranchiseLegendDto[]>;
}

export function createHistoryRepository(
  database?: Kysely<Database>,
): HistoryRepository {
  const resolveDb = () => database ?? getDb();

  return {
    ...createHistoryAwardsRepository(resolveDb),
    ...createHistoryFranchisesRepository(resolveDb),
    ...createHistoryStoriesRepository(resolveDb),
  };
}

export const historyRepository = createHistoryRepository();
