import { getDb, getPgClient } from './index';
import { TEAM_DETAILS_BY_ABBR } from './team-details-data';
import { NBA_FRANCHISES } from './teams-data';

async function runSeed(): Promise<void> {
  await getDb()
    .transaction()
    .execute(async (trx) => {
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

      await trx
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
        .execute();

      for (const franchise of NBA_FRANCHISES) {
        const details = TEAM_DETAILS_BY_ABBR[franchise.abbreviation];
        await trx
          .insertInto('teams')
          .values({
            leagueId: league.id,
            ...franchise,
            nickname: details?.nickname ?? null,
            headCoach: details?.headCoach ?? null,
            arenaCapacity: details?.arenaCapacity ?? null,
            arenaOpenedYear: details?.arenaOpenedYear ?? null,
            arenaAddress: details?.arenaAddress ?? null,
            latitude: details?.latitude ?? null,
            longitude: details?.longitude ?? null,
            isNbaCupWinner: false,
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
              nickname: details?.nickname ?? null,
              headCoach: details?.headCoach ?? null,
              arenaCapacity: details?.arenaCapacity ?? null,
              arenaOpenedYear: details?.arenaOpenedYear ?? null,
              arenaAddress: details?.arenaAddress ?? null,
              latitude: details?.latitude ?? null,
              longitude: details?.longitude ?? null,
              logoUrl: franchise.logoUrl,
              primaryColor: franchise.primaryColor,
              secondaryColor: franchise.secondaryColor,
              championships: franchise.championships,
              isNbaCupWinner: false,
            }),
          )
          .execute();
      }
    });

  console.log('Seed completed: NBA league, active season and 30 franchises');
  await getPgClient().end();
}

await runSeed();
