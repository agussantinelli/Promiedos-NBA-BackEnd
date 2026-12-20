import type { Kysely } from 'kysely';
import { db } from '../db';
import type { Conference, Database } from '../db/schema';

export interface StandingTeamRecord {
  id: number;
  name: string;
  abbreviation: string;
  city: string;
  conference: Conference;
  division: string;
  logoUrl: string | null;
}

export interface CompletedGameRecord {
  homeTeamId: number;
  awayTeamId: number;
  homeScore: number;
  awayScore: number;
}

export interface StandingRepository {
  findTeams(): Promise<StandingTeamRecord[]>;
  findFinalGames(): Promise<CompletedGameRecord[]>;
}

export function createStandingRepository(database: Kysely<Database> = db): StandingRepository {
  return {
    async findTeams() {
      return database
        .selectFrom('teams')
        .select(['id', 'name', 'abbreviation', 'city', 'conference', 'division', 'logoUrl'])
        .orderBy('city', 'asc')
        .orderBy('name', 'asc')
        .execute();
    },

    async findFinalGames() {
      const rows = await database
        .selectFrom('games')
        .select(['homeTeamId', 'awayTeamId', 'homeScore', 'awayScore'])
        .where('status', '=', 'final')
        .where('homeScore', 'is not', null)
        .where('awayScore', 'is not', null)
        .execute();

      return rows
        .filter((row): row is CompletedGameRecord => row.homeScore !== null && row.awayScore !== null);
    },
  };
}

export const standingRepository = createStandingRepository();
