import { sql } from 'kysely';
import { getDb } from './index';
import type { ChampionshipRosterJson, IconicSquadStarter } from './schema';
import {
  ALL_CHAMPIONSHIP_ROSTERS,
  CHAMPIONSHIP_ROTATIONS,
  DAILY_FACTS,
  EXTRA_PLAYER_BIOS,
  FRANCHISE_HISTORICAL_LOGOS,
  FRANCHISE_LEGENDS,
  FRANCHISE_RELOCATIONS,
  FRANCHISE_RIVALRIES,
  HISTORICAL_RECORDS,
  HISTORICAL_STORIES,
  HISTORY_AWARDS,
  HISTORY_CHAMPIONSHIPS,
  HISTORY_PLAYERS,
  ICONIC_SQUADS,
  LEGENDS_EXTRA_PLAYERS,
  PLAYER_BIOS,
  RETIRED_JERSEYS,
  TEAM_HISTORY_PROFILES,
  TEAM_HOF_ENTRIES,
} from './history';

const ALL_PLAYER_BIOS = [...PLAYER_BIOS, ...EXTRA_PLAYER_BIOS];

const PLAYER_NAME_ALIASES: Record<string, string> = {
  'ron artest': 'metta world peace',
  'lew alcindor': 'kareem abdul-jabbar',
  'frank saul': 'pep saul',
  'metta world peace': 'ron artest',
  'anfernee hardaway': 'penny hardaway',
  'vj edgecombe': 'v j edgecombe',
  'alex sarr': 'alexandre sarr',
};

function normalizeBioKey(fullName: string): string {
  return fullName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function resolveRosterPlayerId(
  rawName: string,
  playerIdByName: Map<string, number>,
): number | undefined {
  const normalized = normalizeName(rawName);
  return (
    playerIdByName.get(normalized) ??
    playerIdByName.get(PLAYER_NAME_ALIASES[normalized] ?? '')
  );
}

function normalizeName(fullName: string): string {
  return fullName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

async function seedHistory(): Promise<void> {
  const db = getDb();
  await db.transaction().execute(async (trx) => {
    const teamRows = await trx
      .selectFrom('teams')
      .select(['id', 'abbreviation'])
      .execute();
    const teamIdByAbbr = new Map(
      teamRows.map((row) => [row.abbreviation.toUpperCase(), row.id]),
    );

    const existingPlayers = await trx
      .selectFrom('players')
      .select(['id', 'firstName', 'lastName', 'isActive'])
      .execute();

    const playerIdByName = new Map<string, number>();
    const playerIdByBioKey = new Map<string, number>();
    for (const row of existingPlayers) {
      const full = `${row.firstName} ${row.lastName}`;
      playerIdByName.set(normalizeName(full), row.id);
      playerIdByBioKey.set(normalizeBioKey(full), row.id);
    }

    const playerIdByKey = new Map<string, number>();

    for (const entry of [...HISTORY_PLAYERS, ...LEGENDS_EXTRA_PLAYERS]) {
      const full = `${entry.firstName} ${entry.lastName}`;
      const normalized = normalizeName(full);
      const existingId = playerIdByName.get(normalized);
      const teamId = entry.teamAbbr
        ? (teamIdByAbbr.get(entry.teamAbbr) ?? null)
        : null;

      if (existingId !== undefined) {
        playerIdByKey.set(entry.key, existingId);
        if (!entry.isActive) {
          await trx
            .updateTable('players')
            .set({ isActive: false, era: entry.era })
            .where('id', '=', existingId)
            .execute();
        }
        continue;
      }

      const inserted = await trx
        .insertInto('players')
        .values({
          firstName: entry.firstName,
          lastName: entry.lastName,
          teamId,
          position: entry.position,
          jerseyNumber: entry.jerseyNumber,
          isActive: entry.isActive,
          era: entry.era,
        })
        .returning('id')
        .executeTakeFirstOrThrow();

      playerIdByName.set(normalized, inserted.id);
      playerIdByBioKey.set(normalizeBioKey(full), inserted.id);
      playerIdByKey.set(entry.key, inserted.id);
    }

    for (const bio of ALL_PLAYER_BIOS) {
      const bioKey = normalizeBioKey(bio.fullName);
      const aliasKey = PLAYER_NAME_ALIASES[bioKey];
      const playerId =
        playerIdByBioKey.get(bioKey) ??
        (aliasKey
          ? playerIdByBioKey.get(normalizeBioKey(aliasKey))
          : undefined);

      if (playerId === undefined) continue;

      await trx
        .updateTable('players')
        .set({
          birthPlace: bio.birthPlace,
          nationality: bio.nationality,
          weight: bio.weight,
          wingspan: bio.wingspan,
          draftYear: bio.draftYear,
          draftRound: bio.draftRound,
          draftPick: bio.draftPick,
          draftTeam: bio.draftTeam,
          college: bio.college,
          experienceYears: bio.experienceYears,
          shoots: bio.shoots,
        })
        .where('id', '=', playerId)
        .execute();
    }

    await trx
      .deleteFrom('awards')
      .where('awardType', '=', 'ALL_STAR')
      .execute();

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
        const playerId = resolveRosterPlayerId(playerName, playerIdByName);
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

    for (const hof of TEAM_HOF_ENTRIES) {
      const teamId = teamIdByAbbr.get(hof.teamAbbr);
      const playerId = playerIdByKey.get(hof.playerKey);
      if (!teamId || !playerId) continue;

      await trx
        .insertInto('teamHallOfFame')
        .values({
          teamId,
          playerId,
          inductionYear: hof.inductionYear,
          roleSummary: hof.roleSummary,
        })
        .onConflict((oc) =>
          oc.columns(['teamId', 'playerId']).doUpdateSet({
            inductionYear: hof.inductionYear,
            roleSummary: hof.roleSummary,
          }),
        )
        .execute();
    }

    await trx
      .deleteFrom('dailyFacts')
      .where('month', '=', 6)
      .where('day', '=', 18)
      .where('title', '=', 'El triple milagroso de Ray Allen en el Juego 6')
      .execute();

    await trx
      .deleteFrom('dailyFacts')
      .where('month', '=', 12)
      .where('day', '=', 22)
      .where('title', '=', 'Los 14 triples en un partido de Klay Thompson')
      .execute();

    const existingFacts = await trx
      .selectFrom('dailyFacts')
      .select(['month', 'day', 'title'])
      .execute();

    const factKeys = new Set(
      existingFacts.map((f) => `${f.month}:${f.day}:${f.title}`),
    );

    for (const fact of DAILY_FACTS) {
      const dedupeKey = `${fact.month}:${fact.day}:${fact.title}`;
      if (factKeys.has(dedupeKey)) continue;

      const relatedTeamId = fact.teamAbbr
        ? (teamIdByAbbr.get(fact.teamAbbr) ?? null)
        : null;
      const relatedPlayerId = fact.playerKey
        ? (playerIdByKey.get(fact.playerKey) ?? null)
        : null;

      await trx
        .insertInto('dailyFacts')
        .values({
          month: fact.month,
          day: fact.day,
          year: fact.year,
          league: fact.league,
          title: fact.title,
          description: fact.description,
          relatedTeamId,
          relatedPlayerId,
        })
        .execute();

      factKeys.add(dedupeKey);
    }

    for (const profile of TEAM_HISTORY_PROFILES) {
      const teamId = teamIdByAbbr.get(profile.teamAbbr);
      if (!teamId) continue;

      const previousNamesJson = sql<
        string[]
      >`${JSON.stringify(profile.previousNames)}::jsonb`;
      const rivalsJson = sql<
        string[]
      >`${JSON.stringify(profile.rivals)}::jsonb`;

      await trx
        .insertInto('teamHistoryProfiles')
        .values({
          teamId,
          foundedYear: profile.foundedYear,
          originLeague: profile.originLeague,
          previousNames: previousNamesJson,
          primaryColor: profile.primaryColor,
          secondaryColor: profile.secondaryColor,
          accentColor: profile.accentColor,
          rivals: rivalsJson,
          motto: profile.motto,
          historySummary: profile.historySummary,
          idiosyncrasy: profile.idiosyncrasy,
        })
        .onConflict((oc) =>
          oc.column('teamId').doUpdateSet({
            foundedYear: profile.foundedYear,
            originLeague: profile.originLeague,
            previousNames: previousNamesJson,
            primaryColor: profile.primaryColor,
            secondaryColor: profile.secondaryColor,
            accentColor: profile.accentColor,
            rivals: rivalsJson,
            motto: profile.motto,
            historySummary: profile.historySummary,
            idiosyncrasy: profile.idiosyncrasy,
          }),
        )
        .execute();
    }

    const resolvePlayerId = (
      playerKey: string | null,
      fullName: string | null,
    ): number | null => {
      if (playerKey) {
        const byKey = playerIdByKey.get(playerKey);
        if (byKey !== undefined) {
          return byKey;
        }
      }
      if (fullName) {
        const byName = playerIdByName.get(normalizeName(fullName));
        if (byName !== undefined) {
          return byName;
        }
      }
      return null;
    };

    for (const story of HISTORICAL_STORIES) {
      const relatedTeamIds = story.relatedTeamAbbrs
        .map((abbr) => teamIdByAbbr.get(abbr.toUpperCase()))
        .filter((id): id is number => id !== undefined);

      await trx
        .insertInto('historicalStories')
        .values({
          slug: story.slug,
          title: story.title,
          category: story.category,
          era: story.era,
          league: story.league,
          year: story.year,
          summary: story.summary,
          bodyMarkdown: story.bodyMarkdown,
          relatedTeamIds: sql`${JSON.stringify(relatedTeamIds)}::jsonb`,
          featured: story.featured,
        })
        .onConflict((oc) =>
          oc.column('slug').doUpdateSet({
            title: story.title,
            category: story.category,
            era: story.era,
            league: story.league,
            year: story.year,
            summary: story.summary,
            bodyMarkdown: story.bodyMarkdown,
            relatedTeamIds: sql`${JSON.stringify(relatedTeamIds)}::jsonb`,
            featured: story.featured,
          }),
        )
        .execute();
    }

    for (const relocation of FRANCHISE_RELOCATIONS) {
      const teamId = teamIdByAbbr.get(relocation.teamAbbr.toUpperCase());
      if (teamId === undefined) {
        continue;
      }

      await trx
        .insertInto('franchiseRelocations')
        .values({
          teamId,
          orderIndex: relocation.orderIndex,
          startYear: relocation.startYear,
          endYear: relocation.endYear,
          city: relocation.city,
          teamName: relocation.teamName,
          leagueAtTime: relocation.leagueAtTime,
          arenaName: relocation.arenaName,
          notes: relocation.notes,
        })
        .onConflict((oc) =>
          oc.columns(['teamId', 'orderIndex']).doUpdateSet({
            startYear: relocation.startYear,
            endYear: relocation.endYear,
            city: relocation.city,
            teamName: relocation.teamName,
            leagueAtTime: relocation.leagueAtTime,
            arenaName: relocation.arenaName,
            notes: relocation.notes,
          }),
        )
        .execute();
    }

    await trx.deleteFrom('franchiseLogos').execute();

    for (const logo of FRANCHISE_HISTORICAL_LOGOS) {
      const teamId = teamIdByAbbr.get(logo.teamAbbr.toUpperCase());
      if (teamId === undefined) {
        continue;
      }

      await trx
        .insertInto('franchiseLogos')
        .values({
          teamId,
          startYear: logo.startYear,
          endYear: logo.endYear,
          eraLabel: logo.eraLabel,
          logoUrl: logo.logoUrl,
          description: logo.description,
        })
        .onConflict((oc) =>
          oc.columns(['teamId', 'startYear']).doUpdateSet({
            endYear: logo.endYear,
            eraLabel: logo.eraLabel,
            logoUrl: logo.logoUrl,
            description: logo.description,
          }),
        )
        .execute();
    }

    for (const jersey of RETIRED_JERSEYS) {
      const teamId = teamIdByAbbr.get(jersey.teamAbbr.toUpperCase());
      if (teamId === undefined) {
        continue;
      }

      const playerId = resolvePlayerId(jersey.playerKey, jersey.honoreeName);

      await trx
        .insertInto('retiredJerseys')
        .values({
          teamId,
          jerseyNumber: jersey.jerseyNumber,
          honoreeName: jersey.honoreeName,
          playerId,
          retiredYear: jersey.retiredYear,
          role: jersey.role,
          notes: jersey.notes,
        })
        .onConflict((oc) =>
          oc.columns(['teamId', 'jerseyNumber', 'honoreeName']).doUpdateSet({
            playerId,
            retiredYear: jersey.retiredYear,
            role: jersey.role,
            notes: jersey.notes,
          }),
        )
        .execute();
    }

    for (const rivalry of FRANCHISE_RIVALRIES) {
      const firstTeamId = teamIdByAbbr.get(rivalry.teamAAbbr.toUpperCase());
      const secondTeamId = teamIdByAbbr.get(rivalry.teamBAbbr.toUpperCase());
      if (firstTeamId === undefined || secondTeamId === undefined) {
        continue;
      }

      await trx
        .insertInto('franchiseRivalries')
        .values({
          slug: rivalry.slug,
          firstTeamId,
          secondTeamId,
          title: rivalry.title,
          eraPeak: rivalry.eraPeak,
          playoffSeriesCount: rivalry.playoffSeriesCount,
          summary: rivalry.summary,
          signatureMoment: rivalry.signatureMoment,
        })
        .onConflict((oc) =>
          oc.column('slug').doUpdateSet({
            firstTeamId,
            secondTeamId,
            title: rivalry.title,
            eraPeak: rivalry.eraPeak,
            playoffSeriesCount: rivalry.playoffSeriesCount,
            summary: rivalry.summary,
            signatureMoment: rivalry.signatureMoment,
          }),
        )
        .execute();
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

    for (const legend of FRANCHISE_LEGENDS) {
      const teamId = teamIdByAbbr.get(legend.teamAbbr.toUpperCase()) ?? null;
      const playerId = playerIdByKey.get(legend.playerKey) ?? null;
      if (teamId === null || playerId === null) {
        continue;
      }

      const achievementsJson = sql<
        string[]
      >`${JSON.stringify(legend.achievements)}::jsonb`;

      await trx
        .insertInto('franchiseLegends')
        .values({
          teamId,
          playerId,
          rank: legend.rank,
          yearsWithTeam: legend.yearsWithTeam,
          statsSummary: legend.statsSummary,
          achievements: achievementsJson,
          bioSummary: legend.bioSummary,
        })
        .onConflict((oc) =>
          oc.columns(['teamId', 'rank']).doUpdateSet({
            playerId,
            yearsWithTeam: legend.yearsWithTeam,
            statsSummary: legend.statsSummary,
            achievements: achievementsJson,
            bioSummary: legend.bioSummary,
          }),
        )
        .execute();
    }

    for (const squad of ICONIC_SQUADS) {
      const teamId = squad.teamAbbr
        ? (teamIdByAbbr.get(squad.teamAbbr.toUpperCase()) ?? null)
        : null;
      const lineupJson = sql<
        IconicSquadStarter[]
      >`${JSON.stringify(squad.startingLineup)}::jsonb`;

      await trx
        .insertInto('iconicSquads')
        .values({
          slug: squad.slug,
          teamId,
          league: squad.league,
          seasonLabel: squad.seasonLabel,
          year: squad.year,
          era: squad.era,
          nickname: squad.nickname,
          teamNameAtTime: squad.teamNameAtTime,
          regularSeasonRecord: squad.regularSeasonRecord,
          playoffResult: squad.playoffResult,
          wonChampionship: squad.wonChampionship,
          coachName: squad.coachName,
          startingLineup: lineupJson,
          sixthMan: squad.sixthMan,
          legacySummary: squad.legacySummary,
          signatureMoment: squad.signatureMoment,
          featured: squad.featured,
        })
        .onConflict((oc) =>
          oc.column('slug').doUpdateSet({
            teamId,
            league: squad.league,
            seasonLabel: squad.seasonLabel,
            year: squad.year,
            era: squad.era,
            nickname: squad.nickname,
            teamNameAtTime: squad.teamNameAtTime,
            regularSeasonRecord: squad.regularSeasonRecord,
            playoffResult: squad.playoffResult,
            wonChampionship: squad.wonChampionship,
            coachName: squad.coachName,
            startingLineup: lineupJson,
            sixthMan: squad.sixthMan,
            legacySummary: squad.legacySummary,
            signatureMoment: squad.signatureMoment,
            featured: squad.featured,
          }),
        )
        .execute();
    }
  });

  console.log(
    'Historical seed completed: awards, records, championships, HOF, daily facts, stories, relocations, logos, retired jerseys, rivalries, franchise legends and iconic squads',
  );
}

seedHistory()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Historical seed failed:', err);
    process.exit(1);
  });
