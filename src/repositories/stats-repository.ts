import { sql, type Kysely, type Transaction } from 'kysely';
import { getDb } from '../db';
import type { Database } from '../db/schema';
import type { GameBoxscoreDto, PlayerGameBoxscoreDto } from '../types/stats';
import { computeStocks } from '../utils/stats-math';
import type { StatsRepository } from './stats-repository-types';

export type {
  AggregatedPlayerStatRow,
  GameBoxscoreMeta,
  PlayerStatQueryRow,
  StatsRepository,
} from './stats-repository-types';

async function findUnlinkedPlayerIdByName(
  executor: Kysely<Database> | Transaction<Database>,
  firstName: string,
  lastName: string,
): Promise<number | null> {
  const row = await executor
    .selectFrom('players')
    .select(['id'])
    .where('externalId', 'is', null)
    .where(sql<boolean>`lower(first_name) = ${firstName.trim().toLowerCase()}`)
    .where(sql<boolean>`lower(last_name) = ${lastName.trim().toLowerCase()}`)
    .orderBy('id', 'asc')
    .executeTakeFirst();
  return row?.id ?? null;
}

export function createStatsRepository(
  resolveDb: () => Kysely<Database> = getDb,
): StatsRepository {
  return {
    async findGameBoxscoreMeta(gameId) {
      const row = await resolveDb()
        .selectFrom('games as g')
        .innerJoin('teams as ht', 'ht.id', 'g.homeTeamId')
        .innerJoin('teams as at', 'at.id', 'g.awayTeamId')
        .select([
          'g.id',
          'g.externalId',
          'g.status',
          'g.homeScore',
          'g.awayScore',
          'ht.id as homeId',
          'ht.name as homeName',
          'ht.abbreviation as homeAbbr',
          'ht.city as homeCity',
          'ht.logoUrl as homeLogo',
          'ht.primaryColor as homeColor',
          'at.id as awayId',
          'at.name as awayName',
          'at.abbreviation as awayAbbr',
          'at.city as awayCity',
          'at.logoUrl as awayLogo',
          'at.primaryColor as awayColor',
        ])
        .where('g.id', '=', gameId)
        .executeTakeFirst();

      if (!row) {
        return null;
      }

      return {
        id: row.id,
        externalId: row.externalId,
        status: row.status,
        homeScore: row.homeScore,
        awayScore: row.awayScore,
        homeTeam: {
          id: row.homeId,
          name: row.homeName,
          abbreviation: row.homeAbbr,
          city: row.homeCity,
          logoUrl: row.homeLogo,
          primaryColor: row.homeColor,
        },
        awayTeam: {
          id: row.awayId,
          name: row.awayName,
          abbreviation: row.awayAbbr,
          city: row.awayCity,
          logoUrl: row.awayLogo,
          primaryColor: row.awayColor,
        },
      };
    },

    async findGameBoxscore(gameId, homeTeam, awayTeam): Promise<GameBoxscoreDto | null> {
      const rows = await resolveDb()
        .selectFrom('playerStats as ps')
        .innerJoin('players as p', 'p.id', 'ps.playerId')
        .select([
          'ps.playerId',
          'ps.teamId',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.jerseyNumber',
          'p.photoUrl',
          'ps.started',
          'ps.minutes',
          'ps.points',
          'ps.rebounds',
          'ps.assists',
          'ps.steals',
          'ps.blocks',
          'ps.turnovers',
          'ps.fgMade',
          'ps.fgAttempted',
          'ps.fg3Made',
          'ps.fg3Attempted',
          'ps.ftMade',
          'ps.ftAttempted',
          'ps.plusMinus',
        ])
        .where('ps.gameId', '=', gameId)
        .orderBy('ps.started', 'desc')
        .orderBy('ps.minutes', 'desc')
        .orderBy('ps.points', 'desc')
        .execute();

      if (rows.length === 0) {
        return null;
      }

      const toDto = (row: (typeof rows)[number]): PlayerGameBoxscoreDto => ({
        playerId: row.playerId,
        firstName: row.firstName,
        lastName: row.lastName,
        position: row.position,
        jerseyNumber: row.jerseyNumber,
        photoUrl: row.photoUrl,
        started: row.started,
        minutes: row.minutes,
        points: row.points,
        rebounds: row.rebounds,
        assists: row.assists,
        steals: row.steals,
        blocks: row.blocks,
        stocks: computeStocks(row.steals, row.blocks),
        turnovers: row.turnovers,
        fgMade: row.fgMade,
        fgAttempted: row.fgAttempted,
        fg3Made: row.fg3Made,
        fg3Attempted: row.fg3Attempted,
        ftMade: row.ftMade,
        ftAttempted: row.ftAttempted,
        plusMinus: row.plusMinus,
      });

      return {
        away: {
          team: awayTeam,
          players: rows.filter((r) => r.teamId === awayTeam.id).map(toDto),
        },
        home: {
          team: homeTeam,
          players: rows.filter((r) => r.teamId === homeTeam.id).map(toDto),
        },
      };
    },

    async upsertGameBoxscore(gameId, boxscore) {
      const db = resolveDb();
      const teamRows = await db
        .selectFrom('teams')
        .select(['id', 'abbreviation'])
        .execute();
      const teamMap = new Map(
        teamRows.map((t) => [t.abbreviation.toUpperCase(), t.id]),
      );

      await db.transaction().execute(async (trx) => {
        for (const teamEntry of boxscore.teams) {
          const teamId =
            teamMap.get(teamEntry.teamAbbreviation.toUpperCase()) ?? null;
          if (!teamId) {
            continue;
          }

          for (const stat of teamEntry.players) {
            const existingPlayer = await trx
              .selectFrom('players')
              .select(['id'])
              .where('externalId', '=', stat.externalId)
              .executeTakeFirst();

            let playerId: number;
            if (existingPlayer) {
              playerId = existingPlayer.id;
            } else {
              const unlinkedId = await findUnlinkedPlayerIdByName(
                trx,
                stat.firstName,
                stat.lastName,
              );
              if (unlinkedId !== null) {
                await trx
                  .updateTable('players')
                  .set({
                    externalId: stat.externalId,
                    photoUrl: stat.photoUrl,
                  })
                  .where('id', '=', unlinkedId)
                  .execute();
                playerId = unlinkedId;
              } else {
                const inserted = await trx
                  .insertInto('players')
                  .values({
                    externalId: stat.externalId,
                    firstName: stat.firstName,
                    lastName: stat.lastName,
                    teamId,
                    position: stat.position,
                    jerseyNumber: stat.jerseyNumber,
                    photoUrl: stat.photoUrl,
                  })
                  .returning(['id'])
                  .executeTakeFirstOrThrow();
                playerId = inserted.id;
              }
            }

            await trx
              .insertInto('playerStats')
              .values({
                gameId,
                playerId,
                teamId,
                started: stat.started,
                minutes: stat.minutes,
                points: stat.points,
                rebounds: stat.rebounds,
                assists: stat.assists,
                steals: stat.steals,
                blocks: stat.blocks,
                turnovers: stat.turnovers,
                fgMade: stat.fgMade,
                fgAttempted: stat.fgAttempted,
                fg3Made: stat.fg3Made,
                fg3Attempted: stat.fg3Attempted,
                ftMade: stat.ftMade,
                ftAttempted: stat.ftAttempted,
                plusMinus: stat.plusMinus,
              })
              .onConflict((oc) =>
                oc.columns(['gameId', 'playerId']).doUpdateSet({
                  teamId,
                  started: stat.started,
                  minutes: stat.minutes,
                  points: stat.points,
                  rebounds: stat.rebounds,
                  assists: stat.assists,
                  steals: stat.steals,
                  blocks: stat.blocks,
                  turnovers: stat.turnovers,
                  fgMade: stat.fgMade,
                  fgAttempted: stat.fgAttempted,
                  fg3Made: stat.fg3Made,
                  fg3Attempted: stat.fg3Attempted,
                  ftMade: stat.ftMade,
                  ftAttempted: stat.ftAttempted,
                  plusMinus: stat.plusMinus,
                }),
              )
              .execute();
          }
        }
      });
    },

    async findPlayerStatRows(playerId) {
      return resolveDb()
        .selectFrom('playerStats as ps')
        .innerJoin('players as p', 'p.id', 'ps.playerId')
        .innerJoin('games as g', 'g.id', 'ps.gameId')
        .innerJoin('teams as ht', 'ht.id', 'g.homeTeamId')
        .innerJoin('teams as at', 'at.id', 'g.awayTeamId')
        .leftJoin('teams as pt', 'pt.id', 'p.teamId')
        .select([
          'p.id as playerId',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.jerseyNumber',
          'p.photoUrl',
          'pt.id as teamId',
          'pt.name as teamName',
          'pt.abbreviation as teamAbbreviation',
          'pt.city as teamCity',
          'pt.logoUrl as teamLogoUrl',
          'pt.primaryColor as teamPrimaryColor',
          'g.id as gameId',
          'g.scheduledAt',
          'g.homeTeamId',
          'g.awayTeamId',
          'g.homeScore',
          'g.awayScore',
          'ht.name as homeTeamName',
          'ht.abbreviation as homeTeamAbbr',
          'ht.city as homeTeamCity',
          'ht.logoUrl as homeTeamLogo',
          'ht.primaryColor as homeTeamColor',
          'at.name as awayTeamName',
          'at.abbreviation as awayTeamAbbr',
          'at.city as awayTeamCity',
          'at.logoUrl as awayTeamLogo',
          'at.primaryColor as awayTeamColor',
          'ps.started',
          'ps.minutes',
          'ps.points',
          'ps.rebounds',
          'ps.assists',
          'ps.steals',
          'ps.blocks',
          'ps.turnovers',
          'ps.fgMade',
          'ps.fgAttempted',
          'ps.fg3Made',
          'ps.fg3Attempted',
          'ps.ftMade',
          'ps.ftAttempted',
          'ps.plusMinus',
        ])
        .where('ps.playerId', '=', playerId)
        .orderBy('g.scheduledAt', 'desc')
        .execute();
    },

    async findAllPlayerStatRows(teamId) {
      let query = resolveDb()
        .selectFrom('playerStats as ps')
        .innerJoin('players as p', 'p.id', 'ps.playerId')
        .leftJoin('teams as t', 't.id', 'p.teamId')
        .select((eb) => [
          'p.id as playerId',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.photoUrl',
          't.id as teamId',
          't.name as teamName',
          't.abbreviation as teamAbbreviation',
          't.city as teamCity',
          't.logoUrl as teamLogoUrl',
          't.primaryColor as teamPrimaryColor',
          eb.fn.count<string>('ps.id').as('gamesPlayed'),
          eb.fn.sum<string>('ps.minutes').as('totalMinutes'),
          eb.fn.sum<string>('ps.points').as('totalPoints'),
          eb.fn.sum<string>('ps.rebounds').as('totalRebounds'),
          eb.fn.sum<string>('ps.assists').as('totalAssists'),
          eb.fn.sum<string>('ps.steals').as('totalSteals'),
          eb.fn.sum<string>('ps.blocks').as('totalBlocks'),
          eb.fn.sum<string>('ps.fgMade').as('totalFgMade'),
          eb.fn.sum<string>('ps.fgAttempted').as('totalFgAttempted'),
          eb.fn.sum<string>('ps.fg3Made').as('totalFg3Made'),
          eb.fn.sum<string>('ps.fg3Attempted').as('totalFg3Attempted'),
        ])
        .groupBy([
          'p.id',
          'p.firstName',
          'p.lastName',
          'p.position',
          'p.photoUrl',
          't.id',
          't.name',
          't.abbreviation',
          't.city',
          't.logoUrl',
          't.primaryColor',
        ]);

      if (teamId !== undefined) {
        query = query.where('ps.teamId', '=', teamId);
      }

      const rows = await query.execute();
      return rows.map((row) => ({
        playerId: row.playerId,
        firstName: row.firstName,
        lastName: row.lastName,
        position: row.position,
        photoUrl: row.photoUrl,
        teamId: row.teamId,
        teamName: row.teamName,
        teamAbbreviation: row.teamAbbreviation,
        teamCity: row.teamCity,
        teamLogoUrl: row.teamLogoUrl,
        teamPrimaryColor: row.teamPrimaryColor,
        gamesPlayed: Number(row.gamesPlayed ?? 0),
        totalMinutes: Number(row.totalMinutes ?? 0),
        totalPoints: Number(row.totalPoints ?? 0),
        totalRebounds: Number(row.totalRebounds ?? 0),
        totalAssists: Number(row.totalAssists ?? 0),
        totalSteals: Number(row.totalSteals ?? 0),
        totalBlocks: Number(row.totalBlocks ?? 0),
        totalFgMade: Number(row.totalFgMade ?? 0),
        totalFgAttempted: Number(row.totalFgAttempted ?? 0),
        totalFg3Made: Number(row.totalFg3Made ?? 0),
        totalFg3Attempted: Number(row.totalFg3Attempted ?? 0),
      }));
    },

    async findPlayerExternalId(playerId) {
      const row = await resolveDb()
        .selectFrom('players')
        .select(['externalId'])
        .where('id', '=', playerId)
        .executeTakeFirst();
      return row?.externalId ?? null;
    },

    async resolveLeaderPlayerIds(leaders) {
      if (leaders.length === 0) {
        return new Map();
      }
      const db = resolveDb();
      const [existing, teams] = await Promise.all([
        db
          .selectFrom('players')
          .select(['id', 'externalId'])
          .where(
            'externalId',
            'in',
            leaders.map((l) => l.externalId),
          )
          .execute(),
        db.selectFrom('teams').select(['id', 'abbreviation']).execute(),
      ]);

      const idMap = new Map<string, number>();
      for (const row of existing) {
        if (row.externalId) {
          idMap.set(row.externalId, row.id);
        }
      }

      const teamByAbbr = new Map(
        teams.map((t) => [t.abbreviation.toUpperCase(), t.id]),
      );

      for (const leader of leaders) {
        if (idMap.has(leader.externalId)) {
          continue;
        }
        const teamId =
          teamByAbbr.get(leader.teamAbbreviation.toUpperCase()) ?? null;
        const unlinkedId = await findUnlinkedPlayerIdByName(
          db,
          leader.firstName,
          leader.lastName,
        );
        if (unlinkedId !== null) {
          await db
            .updateTable('players')
            .set({
              externalId: leader.externalId,
              photoUrl: leader.photoUrl,
            })
            .where('id', '=', unlinkedId)
            .execute();
          idMap.set(leader.externalId, unlinkedId);
          continue;
        }
        const inserted = await db
          .insertInto('players')
          .values({
            externalId: leader.externalId,
            firstName: leader.firstName,
            lastName: leader.lastName,
            teamId,
            position: leader.position,
            photoUrl: leader.photoUrl,
          })
          .onConflict((oc) =>
            oc.column('externalId').doUpdateSet({
              photoUrl: leader.photoUrl,
            }),
          )
          .returning(['id'])
          .executeTakeFirst();
        if (inserted) {
          idMap.set(leader.externalId, inserted.id);
        }
      }

      return idMap;
    },
  };
}

export const statsRepository = createStatsRepository();
