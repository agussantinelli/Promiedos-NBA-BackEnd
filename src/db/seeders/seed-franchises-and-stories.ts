import { sql } from 'kysely';
import {
  DAILY_FACTS,
  FRANCHISE_HISTORICAL_LOGOS,
  FRANCHISE_LEGENDS,
  FRANCHISE_RELOCATIONS,
  FRANCHISE_RIVALRIES,
  HISTORICAL_STORIES,
  ICONIC_SQUADS,
  RETIRED_JERSEYS,
  TEAM_HISTORY_PROFILES,
  TEAM_HOF_ENTRIES,
} from '../history';
import type { IconicSquadStarter } from '../schema';
import type { HistorySeedContext, SeedTrx } from './seed-history-types';

export async function seedFranchisesAndStories(
  trx: SeedTrx,
  ctx: HistorySeedContext,
): Promise<void> {
  const { teamIdByAbbr, playerIdByKey, resolvePlayerId, resolveRosterPlayerId } =
    ctx;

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
    const rivalsJson = sql<string[]>`${JSON.stringify(profile.rivals)}::jsonb`;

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

  for (const story of HISTORICAL_STORIES) {
    const relatedTeamIds = story.relatedTeamAbbrs
      .map((abbr) => teamIdByAbbr.get(abbr.toUpperCase()))
      .filter((id): id is number => id !== undefined);
    const relatedPlayerIds = Array.from(
      new Set(
        (story.relatedPlayerNames ?? [])
          .map((name) => resolveRosterPlayerId(name))
          .filter((id): id is number => id !== undefined),
      ),
    );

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
        relatedPlayerIds: sql`${JSON.stringify(relatedPlayerIds)}::jsonb`,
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
          relatedPlayerIds: sql`${JSON.stringify(relatedPlayerIds)}::jsonb`,
          featured: story.featured,
        }),
      )
      .execute();
  }

  for (const relocation of FRANCHISE_RELOCATIONS) {
    const teamId = teamIdByAbbr.get(relocation.teamAbbr.toUpperCase());
    if (teamId === undefined) continue;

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
    if (teamId === undefined) continue;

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
    if (teamId === undefined) continue;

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
    if (firstTeamId === undefined || secondTeamId === undefined) continue;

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

  for (const legend of FRANCHISE_LEGENDS) {
    const teamId = teamIdByAbbr.get(legend.teamAbbr.toUpperCase()) ?? null;
    const playerId = playerIdByKey.get(legend.playerKey) ?? null;
    if (teamId === null || playerId === null) continue;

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
}
