import type { Kysely } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type { ExternalTeamRoster } from '../providers/nba-provider';
import type {
  ListTeamsFilters,
  TeamDetailDto,
  TeamRecentGameDto,
  TeamRosterPlayerDto,
  TeamSummaryDto,
} from '../types/team';
import {
  computePercentage,
  computePerGameAverage,
  computeStocks,
} from '../utils/stats-math';

export interface TeamRepository {
  findMany(filters: ListTeamsFilters): Promise<TeamSummaryDto[]>;
  findById(id: number): Promise<TeamDetailDto | undefined>;
  findRecentGames(teamId: number, limit: number): Promise<TeamRecentGameDto[]>;
  findRosterPlayers(teamId: number): Promise<TeamRosterPlayerDto[]>;
  syncRoster?(teamId: number, roster: ExternalTeamRoster): Promise<void>;
}

export function createTeamRepository(
  database?: Kysely<Database>,
): TeamRepository {
  const resolveDb = () => database ?? getDb();

  return {
    async findMany(filters) {
      let query = resolveDb()
        .selectFrom('teams')
        .select([
          'id',
          'name',
          'abbreviation',
          'city',
          'conference',
          'division',
          'logoUrl',
          'primaryColor',
          'secondaryColor',
          'championships',
          'latitude',
          'longitude',
          'arena',
          'arenaAddress',
        ]);

      if (filters.conference) {
        query = query.where('conference', '=', filters.conference);
      }

      if (filters.division) {
        query = query.where('division', '=', filters.division);
      }

      return query.orderBy('city', 'asc').orderBy('name', 'asc').execute();
    },

    async findById(id) {
      return resolveDb()
        .selectFrom('teams')
        .select([
          'id',
          'name',
          'abbreviation',
          'city',
          'conference',
          'division',
          'foundedYear',
          'arena',
          'arenaImageUrl',
          'nickname',
          'headCoach',
          'arenaCapacity',
          'arenaOpenedYear',
          'arenaAddress',
          'latitude',
          'longitude',
          'isNbaCupWinner',
          'logoUrl',
          'primaryColor',
          'secondaryColor',
          'championships',
        ])
        .where('id', '=', id)
        .executeTakeFirst();
    },

    async findRecentGames(teamId, limit) {
      const rows = await resolveDb()
        .selectFrom('games as g')
        .innerJoin('teams as ht', 'ht.id', 'g.homeTeamId')
        .innerJoin('teams as at', 'at.id', 'g.awayTeamId')
        .select([
          'g.id as gameId',
          'g.scheduledAt',
          'g.homeTeamId',
          'g.awayTeamId',
          'g.homeScore',
          'g.awayScore',
          'ht.name as homeName',
          'ht.abbreviation as homeAbbreviation',
          'ht.city as homeCity',
          'ht.logoUrl as homeLogoUrl',
          'at.name as awayName',
          'at.abbreviation as awayAbbreviation',
          'at.city as awayCity',
          'at.logoUrl as awayLogoUrl',
        ])
        .where('g.status', '=', 'final')
        .where('g.homeScore', 'is not', null)
        .where('g.awayScore', 'is not', null)
        .where((eb) =>
          eb.or([
            eb('g.homeTeamId', '=', teamId),
            eb('g.awayTeamId', '=', teamId),
          ]),
        )
        .orderBy('g.scheduledAt', 'desc')
        .limit(limit)
        .execute();

      if (rows.length === 0) {
        return [];
      }

      const gameIds = rows.map((r) => r.gameId);
      const scorerRows = await resolveDb()
        .selectFrom('playerStats as ps')
        .innerJoin('players as p', 'p.id', 'ps.playerId')
        .select(['ps.gameId', 'p.firstName', 'p.lastName', 'ps.points'])
        .where('ps.gameId', 'in', gameIds)
        .where('p.teamId', '=', teamId)
        .orderBy('ps.points', 'desc')
        .execute();

      const topScorerByGame = new Map<
        number,
        { firstName: string; lastName: string; points: number }
      >();
      for (const s of scorerRows) {
        if (!topScorerByGame.has(s.gameId)) {
          topScorerByGame.set(s.gameId, {
            firstName: s.firstName,
            lastName: s.lastName,
            points: s.points,
          });
        }
      }

      return rows.map((row) => {
        const isHome = row.homeTeamId === teamId;
        const teamScore = (isHome ? row.homeScore : row.awayScore) ?? 0;
        const opponentScore = (isHome ? row.awayScore : row.homeScore) ?? 0;

        return {
          gameId: row.gameId,
          scheduledAt: row.scheduledAt.toISOString(),
          isHome,
          opponent: isHome
            ? {
                id: row.awayTeamId,
                name: row.awayName,
                abbreviation: row.awayAbbreviation,
                city: row.awayCity,
                logoUrl: row.awayLogoUrl,
              }
            : {
                id: row.homeTeamId,
                name: row.homeName,
                abbreviation: row.homeAbbreviation,
                city: row.homeCity,
                logoUrl: row.homeLogoUrl,
              },
          teamScore,
          opponentScore,
          result: teamScore >= opponentScore ? 'W' : 'L',
          topScorer: topScorerByGame.get(row.gameId) ?? null,
        };
      });
    },

    async findRosterPlayers(teamId) {
      const tenurePlayers = await resolveDb()
        .selectFrom('playerTeamTenures as t')
        .innerJoin('players as p', 'p.id', 't.playerId')
        .select([
          'p.id',
          'p.firstName',
          'p.lastName',
          't.position',
          't.jerseyNumber',
          'p.birthDate',
          'p.height',
          'p.photoUrl',
        ])
        .where('t.teamId', '=', teamId)
        .where('t.isActive', '=', true)
        .where('p.isActive', '=', true)
        .orderBy('t.jerseyNumber', 'asc')
        .orderBy('p.lastName', 'asc')
        .execute();

      const basePlayers =
        tenurePlayers.length > 0
          ? tenurePlayers
          : await resolveDb()
              .selectFrom('players')
              .select([
                'id',
                'firstName',
                'lastName',
                'position',
                'jerseyNumber',
                'birthDate',
                'height',
                'photoUrl',
              ])
              .where('teamId', '=', teamId)
              .where('isActive', '=', true)
              .orderBy('jerseyNumber', 'asc')
              .orderBy('lastName', 'asc')
              .execute();

      if (basePlayers.length === 0) {
        return [];
      }

      const playerIds = basePlayers.map((p) => p.id);
      const statRows = await resolveDb()
        .selectFrom('playerStats')
        .select([
          'playerId',
          'points',
          'assists',
          'rebounds',
          'steals',
          'blocks',
          'fgMade',
          'fgAttempted',
          'fg3Made',
          'fg3Attempted',
          'minutes',
        ])
        .where('playerId', 'in', playerIds)
        .where('minutes', '>', 0)
        .execute();

      const aggByPlayer = new Map<
        number,
        {
          gp: number;
          pts: number;
          ast: number;
          reb: number;
          stl: number;
          blk: number;
          fgm: number;
          fga: number;
          fg3m: number;
          fg3a: number;
        }
      >();

      for (const s of statRows) {
        const cur = aggByPlayer.get(s.playerId) ?? {
          gp: 0,
          pts: 0,
          ast: 0,
          reb: 0,
          stl: 0,
          blk: 0,
          fgm: 0,
          fga: 0,
          fg3m: 0,
          fg3a: 0,
        };
        cur.gp += 1;
        cur.pts += s.points;
        cur.ast += s.assists;
        cur.reb += s.rebounds;
        cur.stl += s.steals;
        cur.blk += s.blocks;
        cur.fgm += s.fgMade;
        cur.fga += s.fgAttempted;
        cur.fg3m += s.fg3Made;
        cur.fg3a += s.fg3Attempted;
        aggByPlayer.set(s.playerId, cur);
      }

      return basePlayers.map((player) => {
        const agg = aggByPlayer.get(player.id);
        if (!agg || agg.gp === 0) {
          return {
            ...player,
            ppg: null,
            apg: null,
            rpg: null,
            stocks: null,
            spg: null,
            bpg: null,
            fgPct: null,
            fg3Pct: null,
          };
        }
        return {
          ...player,
          ppg: computePerGameAverage(agg.pts, agg.gp),
          apg: computePerGameAverage(agg.ast, agg.gp),
          rpg: computePerGameAverage(agg.reb, agg.gp),
          stocks: computePerGameAverage(
            computeStocks(agg.stl, agg.blk),
            agg.gp,
          ),
          spg: computePerGameAverage(agg.stl, agg.gp),
          bpg: computePerGameAverage(agg.blk, agg.gp),
          fgPct: computePercentage(agg.fgm, agg.fga),
          fg3Pct: computePercentage(agg.fg3m, agg.fg3a),
        };
      });
    },

    async syncRoster(teamId, roster) {
      await resolveDb()
        .transaction()
        .execute(async (trx) => {
          if (roster.headCoach) {
            await trx
              .updateTable('teams')
              .set({ headCoach: roster.headCoach })
              .where('id', '=', teamId)
              .execute();
          }

          const activePlayerIds: number[] = [];
          const now = new Date();

          const unlinkedPlayers = await trx
            .selectFrom('players')
            .select(['id', 'firstName', 'lastName'])
            .where('externalId', 'is', null)
            .execute();

          const normName = (value: string) =>
            value
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/\b(iii|iv|v)\b/gi, '')
              .replace(/[^a-z0-9 ]/gi, ' ')
              .replace(/\s+/g, ' ')
              .trim()
              .toLowerCase();

          const unlinkedByName = new Map(
            unlinkedPlayers.map((p) => [
              normName(`${p.firstName} ${p.lastName}`),
              p.id,
            ]),
          );

          for (const entry of roster.players) {
            const existingByExternal = await trx
              .selectFrom('players')
              .select(['id'])
              .where('externalId', '=', entry.externalId)
              .executeTakeFirst();

            const matchedUnlinkedId = !existingByExternal
              ? unlinkedByName.get(
                  normName(`${entry.firstName} ${entry.lastName}`),
                )
              : undefined;

            let playerId: number;
            if (existingByExternal || matchedUnlinkedId !== undefined) {
              playerId = existingByExternal?.id ?? matchedUnlinkedId!;
              if (matchedUnlinkedId !== undefined) {
                unlinkedByName.delete(
                  normName(`${entry.firstName} ${entry.lastName}`),
                );
              }
              await trx
                .updateTable('players')
                .set({
                  externalId: entry.externalId,
                  firstName: entry.firstName,
                  lastName: entry.lastName,
                  teamId,
                  position: entry.position,
                  jerseyNumber: entry.jerseyNumber,
                  birthDate: entry.birthDate,
                  height: entry.height,
                  photoUrl: entry.photoUrl,
                  ...(entry.birthPlace !== undefined && {
                    birthPlace: entry.birthPlace,
                  }),
                  ...(entry.nationality !== undefined && {
                    nationality: entry.nationality,
                  }),
                  ...(entry.weight !== undefined && { weight: entry.weight }),
                  ...(entry.draftYear !== undefined && {
                    draftYear: entry.draftYear,
                  }),
                  ...(entry.draftRound !== undefined && {
                    draftRound: entry.draftRound,
                  }),
                  ...(entry.draftPick !== undefined && {
                    draftPick: entry.draftPick,
                  }),
                  ...(entry.draftTeam !== undefined && {
                    draftTeam: entry.draftTeam,
                  }),
                  ...(entry.college !== undefined && {
                    college: entry.college,
                  }),
                  ...(entry.experienceYears !== undefined && {
                    experienceYears: entry.experienceYears,
                  }),
                })
                .where('id', '=', playerId)
                .execute();
            } else {
              const inserted = await trx
                .insertInto('players')
                .values({
                  externalId: entry.externalId,
                  firstName: entry.firstName,
                  lastName: entry.lastName,
                  teamId,
                  position: entry.position,
                  jerseyNumber: entry.jerseyNumber,
                  birthDate: entry.birthDate,
                  height: entry.height,
                  photoUrl: entry.photoUrl,
                  birthPlace: entry.birthPlace ?? null,
                  nationality: entry.nationality ?? null,
                  weight: entry.weight ?? null,
                  draftYear: entry.draftYear ?? null,
                  draftRound: entry.draftRound ?? null,
                  draftPick: entry.draftPick ?? null,
                  draftTeam: entry.draftTeam ?? null,
                  college: entry.college ?? null,
                  experienceYears: entry.experienceYears ?? null,
                })
                .returning(['id'])
                .executeTakeFirstOrThrow();
              playerId = inserted.id;
            }

            activePlayerIds.push(playerId);

            await trx
              .updateTable('playerTeamTenures')
              .set({ isActive: false, leftAt: now })
              .where('playerId', '=', playerId)
              .where('teamId', '!=', teamId)
              .where('isActive', '=', true)
              .execute();

            const activeTenure = await trx
              .selectFrom('playerTeamTenures')
              .select(['id'])
              .where('playerId', '=', playerId)
              .where('teamId', '=', teamId)
              .where('isActive', '=', true)
              .executeTakeFirst();

            if (activeTenure) {
              await trx
                .updateTable('playerTeamTenures')
                .set({
                  jerseyNumber: entry.jerseyNumber,
                  position: entry.position,
                })
                .where('id', '=', activeTenure.id)
                .execute();
            } else {
              await trx
                .insertInto('playerTeamTenures')
                .values({
                  playerId,
                  teamId,
                  jerseyNumber: entry.jerseyNumber,
                  position: entry.position,
                  isActive: true,
                  joinedAt: now,
                })
                .execute();
            }
          }

          if (activePlayerIds.length > 0) {
            await trx
              .updateTable('playerTeamTenures')
              .set({ isActive: false, leftAt: now })
              .where('teamId', '=', teamId)
              .where('isActive', '=', true)
              .where('playerId', 'not in', activePlayerIds)
              .execute();
          }
        });
    },
  };
}

export const teamRepository = createTeamRepository();
