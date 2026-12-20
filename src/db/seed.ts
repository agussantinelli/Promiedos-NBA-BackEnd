import { getDb, getPgClient } from './index';
import { NBA_FRANCHISES } from './teams-data';

async function runSeed(): Promise<void> {
  await getDb().transaction().execute(async (trx) => {
    const league = await trx
      .insertInto('leagues')
      .values({
        slug: 'nba',
        name: 'NBA',
        quarterMinutes: 12,
      })
      .onConflict((oc) =>
        oc.column('slug').doUpdateSet({
          name: 'NBA',
          quarterMinutes: 12,
        }),
      )
      .returning(['id'])
      .executeTakeFirstOrThrow();

    const season = await trx
      .insertInto('seasons')
      .values({
        leagueId: league.id,
        label: '2025-26',
        isActive: true,
      })
      .onConflict((oc) =>
        oc.columns(['leagueId', 'label']).doUpdateSet({
          isActive: true,
        }),
      )
      .returning(['id'])
      .executeTakeFirstOrThrow();

    for (const franchise of NBA_FRANCHISES) {
      await trx
        .insertInto('teams')
        .values({
          leagueId: league.id,
          ...franchise,
        })
        .onConflict((oc) =>
          oc.column('abbreviation').doUpdateSet({
            leagueId: league.id,
            name: franchise.name,
            city: franchise.city,
            conference: franchise.conference,
            division: franchise.division,
            foundedYear: franchise.foundedYear,
            arena: franchise.arena,
            arenaImageUrl: franchise.arenaImageUrl,
            logoUrl: franchise.logoUrl,
            primaryColor: franchise.primaryColor,
            secondaryColor: franchise.secondaryColor,
            championships: franchise.championships,
          }),
        )
        .execute();
    }

    const existingPlayers = await trx.selectFrom('players').select(['id']).limit(1).execute();

    if (existingPlayers.length === 0) {
      const sampleTeams = await trx
        .selectFrom('teams')
        .select(['id', 'abbreviation'])
        .where('abbreviation', 'in', ['LAL', 'BOS', 'DEN', 'SAS'])
        .execute();

      const teamMap = new Map(sampleTeams.map((team) => [team.abbreviation, team.id]));

      await trx
        .insertInto('players')
        .values([
          {
            firstName: 'LeBron',
            lastName: 'James',
            teamId: teamMap.get('LAL') ?? null,
            position: 'F',
            jerseyNumber: 23,
            photoUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
          },
          {
            firstName: 'Jayson',
            lastName: 'Tatum',
            teamId: teamMap.get('BOS') ?? null,
            position: 'F',
            jerseyNumber: 0,
            photoUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1628369.png',
          },
          {
            firstName: 'Nikola',
            lastName: 'Jokic',
            teamId: teamMap.get('DEN') ?? null,
            position: 'C',
            jerseyNumber: 15,
            photoUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203999.png',
          },
          {
            firstName: 'Victor',
            lastName: 'Wembanyama',
            teamId: teamMap.get('SAS') ?? null,
            position: 'C',
            jerseyNumber: 1,
            photoUrl: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1641705.png',
          },
        ])
        .execute();
    }

    const existingGames = await trx.selectFrom('games').select(['id']).limit(1).execute();

    if (existingGames.length === 0) {
      const sampleTeams = await trx
        .selectFrom('teams')
        .select(['id', 'abbreviation'])
        .where('abbreviation', 'in', ['LAL', 'BOS', 'DEN', 'SAS'])
        .execute();

      const teamMap = new Map(sampleTeams.map((team) => [team.abbreviation, team.id]));
      const lal = teamMap.get('LAL');
      const bos = teamMap.get('BOS');
      const den = teamMap.get('DEN');
      const sas = teamMap.get('SAS');

      if (lal && bos && den && sas) {
        const now = new Date();
        await trx
          .insertInto('games')
          .values([
            {
              seasonId: season.id,
              homeTeamId: bos,
              awayTeamId: lal,
              homeScore: 114,
              awayScore: 109,
              status: 'final',
              period: 4,
              clock: '00:00',
              quarterScores: { home: [28, 30, 27, 29], away: [26, 28, 29, 26] },
              scheduledAt: now,
            },
            {
              seasonId: season.id,
              homeTeamId: den,
              awayTeamId: sas,
              homeScore: 84,
              awayScore: 81,
              status: 'live',
              period: 3,
              clock: '04:12',
              quarterScores: { home: [31, 29, 24], away: [27, 30, 24] },
              scheduledAt: now,
            },
          ])
          .execute();
      }
    }
  });

  console.log('Seed completed: NBA league, active season, 30 franchises and sample data');
  await getPgClient().end();
}

await runSeed();
