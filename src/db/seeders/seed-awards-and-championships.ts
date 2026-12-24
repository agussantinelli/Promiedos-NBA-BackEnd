import { sql } from 'kysely';
import {
  ALL_CHAMPIONSHIP_ROSTERS,
  CHAMPIONSHIP_ROTATIONS,
  HISTORICAL_RECORDS,
  HISTORY_AWARDS,
  HISTORY_CHAMPIONSHIPS,
} from '../history';
import type { ChampionshipRosterJson } from '../schema';
import type { HistorySeedContext, SeedTrx } from './seed-history-types';

export async function seedAwardsAndChampionships(
  trx: SeedTrx,
  ctx: HistorySeedContext,
): Promise<void> {
  const { teamIdByAbbr, playerIdByKey, resolvePlayerId, resolveRosterPlayerId } =
    ctx;

  await trx
    .deleteFrom('awards')
    .where('awardType', 'in', [
      'ALL_STAR',
      'ALL_NBA_1',
      'ALL_NBA_2',
      'ALL_NBA_3',
      'ALL_DEF_1',
      'ALL_DEF_2',
    ])
    .execute();

  const existingAwards = await trx
    .selectFrom('awards')
    .select(['playerId', 'awardType', 'awardYear', 'teamId'])
    .execute();

  const awardKeys = new Set(
    existingAwards.map(
      (a) =>
        `${a.playerId}:${a.awardType}:${a.awardYear}:${a.teamId ?? 'null'}`,
    ),
  );

  for (const award of HISTORY_AWARDS) {
    const playerId = playerIdByKey.get(award.playerKey);
    if (!playerId) continue;

    const teamId = award.teamAbbr
      ? (teamIdByAbbr.get(award.teamAbbr) ?? null)
      : null;
    const dedupeKey = `${playerId}:${award.awardType}:${award.awardYear}:${teamId ?? 'null'}`;
    if (awardKeys.has(dedupeKey)) continue;

    await trx
      .insertInto('awards')
      .values({
        playerId,
        teamId,
        seasonId: null,
        awardType: award.awardType,
        awardYear: award.awardYear,
        inductionYear: award.inductionYear ?? null,
        notes: award.notes ?? null,
      })
      .execute();

    awardKeys.add(dedupeKey);
  }

  const existingRecords = await trx
    .selectFrom('historicalRecords')
    .select(['id', 'playerId', 'title', 'teamId'])
    .execute();

  const recordByKey = new Map(
    existingRecords.map((r) => [`${r.playerId ?? 'null'}:${r.title}`, r]),
  );

  for (const record of HISTORICAL_RECORDS) {
    const playerId = record.playerKey
      ? (playerIdByKey.get(record.playerKey) ?? null)
      : null;
    const teamId = record.teamAbbr
      ? (teamIdByAbbr.get(record.teamAbbr) ?? null)
      : null;
    const dedupeKey = `${playerId ?? 'null'}:${record.title}`;
    const existing = recordByKey.get(dedupeKey);
    if (existing) {
      if (existing.teamId !== teamId) {
        await trx
          .updateTable('historicalRecords')
          .set({ teamId })
          .where('id', '=', existing.id)
          .execute();
      }
      continue;
    }

    await trx
      .insertInto('historicalRecords')
      .values({
        playerId,
        teamId,
        category: record.category,
        title: record.title,
        description: record.description,
        recordValue: record.recordValue,
        recordYear: record.recordYear,
      })
      .execute();
  }

  for (const champ of HISTORY_CHAMPIONSHIPS) {
    const franchiseId = champ.franchiseAbbr
      ? (teamIdByAbbr.get(champ.franchiseAbbr) ?? null)
      : null;
    const runnerUpFranchiseId = champ.runnerUpFranchiseAbbr
      ? (teamIdByAbbr.get(champ.runnerUpFranchiseAbbr) ?? null)
      : null;
    const finalsMvpPlayerId = champ.finalsMvpKey
      ? (playerIdByKey.get(champ.finalsMvpKey) ?? null)
      : null;

    const champRow = await trx
      .insertInto('championships')
      .values({
        league: champ.league,
        year: champ.year,
        franchiseId,
        teamNameAtTime: champ.teamNameAtTime,
        runnerUpFranchiseId,
        runnerUpName: champ.runnerUpName,
        seriesScore: champ.seriesScore,
        coachName: champ.coachName,
        finalsMvpPlayerId,
      })
      .onConflict((oc) =>
        oc.columns(['league', 'year']).doUpdateSet({
          franchiseId,
          teamNameAtTime: champ.teamNameAtTime,
          runnerUpFranchiseId,
          runnerUpName: champ.runnerUpName,
          seriesScore: champ.seriesScore,
          coachName: champ.coachName,
          finalsMvpPlayerId,
        }),
      )
      .returning('id')
      .executeTakeFirstOrThrow();

    for (const member of champ.lineup) {
      const playerId = playerIdByKey.get(member.playerKey);
      if (!playerId) continue;

      await trx
        .insertInto('championshipLineups')
        .values({
          championshipId: champRow.id,
          playerId,
          position: member.position,
          isFinalsMvp: member.isFinalsMvp ?? false,
        })
        .onConflict((oc) =>
          oc.columns(['championshipId', 'playerId']).doUpdateSet({
            position: member.position,
            isFinalsMvp: member.isFinalsMvp ?? false,
          }),
        )
        .execute();
    }
  }

  const ringKeys = new Set(
    existingAwards
      .filter((a) => a.awardType === 'RING_NBA' || a.awardType === 'RING_ABA')
      .map((a) => `${a.playerId}:${a.awardType}:${a.awardYear}`),
  );

  for (const roster of ALL_CHAMPIONSHIP_ROSTERS) {
    const franchiseId = roster.teamAbbr
      ? (teamIdByAbbr.get(roster.teamAbbr) ?? null)
      : null;
    const ringType = roster.league === 'NBA' ? 'RING_NBA' : 'RING_ABA';

    await trx
      .updateTable('championships')
      .set({
        roster: sql<ChampionshipRosterJson>`${JSON.stringify({
          starters: roster.starters,
          bench: roster.bench,
        })}::jsonb`,
      })
      .where('league', '=', roster.league)
      .where('year', '=', roster.year)
      .execute();

    const fullSquad = [...roster.starters, ...roster.bench];
    for (const playerName of fullSquad) {
      const playerId = resolveRosterPlayerId(playerName);
      if (playerId === undefined) continue;

      const ringKey = `${playerId}:${ringType}:${roster.year}`;
      if (ringKeys.has(ringKey)) continue;

      await trx
        .insertInto('awards')
        .values({
          playerId,
          teamId: franchiseId,
          seasonId: null,
          awardType: ringType,
          awardYear: roster.year,
          inductionYear: null,
          notes: roster.teamNameAtTime,
        })
        .execute();

      ringKeys.add(ringKey);
    }
  }

  for (const rotation of CHAMPIONSHIP_ROTATIONS) {
    const championship = await trx
      .selectFrom('championships')
      .select(['id'])
      .where('league', '=', rotation.league)
      .where('year', '=', rotation.year)
      .executeTakeFirst();

    if (!championship) {
      continue;
    }

    const sixthManPlayerId = resolvePlayerId(
      rotation.sixthManKey,
      rotation.sixthManName,
    );

    await trx
      .updateTable('championships')
      .set({
        sixthManName: rotation.sixthManName,
        sixthManPlayerId,
        sixthManNotes: rotation.sixthManNotes,
        finalsMvpStats: rotation.finalsMvpStats,
      })
      .where('id', '=', championship.id)
      .execute();

    if (rotation.historicLineup && rotation.historicLineup.length > 0) {
      const existingLineup = await trx
        .selectFrom('championshipLineups')
        .select(['id'])
        .where('championshipId', '=', championship.id)
        .execute();

      if (existingLineup.length === 0) {
        for (const slot of rotation.historicLineup) {
          const playerId = resolvePlayerId(slot.playerKey, slot.playerName);
          if (playerId === null) {
            continue;
          }

          await trx
            .insertInto('championshipLineups')
            .values({
              championshipId: championship.id,
              playerId,
              position: slot.position,
              isFinalsMvp: slot.isFinalsMvp ?? false,
            })
            .execute();
        }
      }
    }
  }
}
