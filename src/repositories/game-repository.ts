import type { Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database, GameStatus, QuarterScores } from '../db/schema';
import type { GameDto } from '../types/game';

export interface GameRepository {
  findByUtcRange(start: Date, end: Date): Promise<GameDto[]>;
  findById(id: number): Promise<GameDto | undefined>;
}

interface JoinedGameRow {
  id: number;
  status: GameStatus;
  period: number | null;
  clock: string | null;
  homeScore: number | null;
  awayScore: number | null;
  quarterScores: QuarterScores | null;
  scheduledAt: Date;
  homeTeamId: number;
  homeTeamName: string;
  homeTeamAbbreviation: string;
  homeTeamCity: string;
  homeTeamLogoUrl: string | null;
  homeTeamPrimaryColor: string | null;
  awayTeamId: number;
  awayTeamName: string;
  awayTeamAbbreviation: string;
  awayTeamCity: string;
  awayTeamLogoUrl: string | null;
  awayTeamPrimaryColor: string | null;
}

function mapGameRow(row: JoinedGameRow): GameDto {
  return {
    id: row.id,
    status: row.status,
    period: row.period,
    clock: row.clock,
    homeScore: row.homeScore,
    awayScore: row.awayScore,
    quarterScores: row.quarterScores,
    scheduledAt: row.scheduledAt.toISOString(),
    homeTeam: {
      id: row.homeTeamId,
      name: row.homeTeamName,
      abbreviation: row.homeTeamAbbreviation,
      city: row.homeTeamCity,
      logoUrl: row.homeTeamLogoUrl,
      primaryColor: row.homeTeamPrimaryColor,
    },
    awayTeam: {
      id: row.awayTeamId,
      name: row.awayTeamName,
      abbreviation: row.awayTeamAbbreviation,
      city: row.awayTeamCity,
      logoUrl: row.awayTeamLogoUrl,
      primaryColor: row.awayTeamPrimaryColor,
    },
  };
}

function baseGamesQuery(database: Kysely<Database>) {
  return database
    .selectFrom('games as g')
    .innerJoin('teams as ht', 'ht.id', 'g.homeTeamId')
    .innerJoin('teams as at', 'at.id', 'g.awayTeamId')
    .select([
      'g.id',
      'g.status',
      'g.period',
      'g.clock',
      'g.homeScore',
      'g.awayScore',
      'g.quarterScores',
      'g.scheduledAt',
      'ht.id as homeTeamId',
      'ht.name as homeTeamName',
      'ht.abbreviation as homeTeamAbbreviation',
      'ht.city as homeTeamCity',
      'ht.logoUrl as homeTeamLogoUrl',
      'ht.primaryColor as homeTeamPrimaryColor',
      'at.id as awayTeamId',
      'at.name as awayTeamName',
      'at.abbreviation as awayTeamAbbreviation',
      'at.city as awayTeamCity',
      'at.logoUrl as awayTeamLogoUrl',
      'at.primaryColor as awayTeamPrimaryColor',
    ]);
}

export function createGameRepository(database?: Kysely<Database>): GameRepository {
  const resolveDb = () => database ?? getDb();

  return {
    async findByUtcRange(start, end) {
      const rows = await baseGamesQuery(resolveDb())
        .where('g.scheduledAt', '>=', start)
        .where('g.scheduledAt', '<', end)
        .orderBy('g.scheduledAt', 'asc')
        .orderBy('g.id', 'asc')
        .execute();

      return rows.map(mapGameRow);
    },

    async findById(id) {
      const row = await baseGamesQuery(resolveDb()).where('g.id', '=', id).executeTakeFirst();
      return row ? mapGameRow(row) : undefined;
    },
  };
}

export const gameRepository = createGameRepository();
