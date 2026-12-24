import { getDb } from './index';
import { seedAwardsAndChampionships } from './seeders/seed-awards-and-championships';
import { seedFranchisesAndStories } from './seeders/seed-franchises-and-stories';
import { seedPlayersAndBios } from './seeders/seed-players-and-bios';

async function seedHistory(): Promise<void> {
  const db = getDb();
  await db.transaction().execute(async (trx) => {
    const ctx = await seedPlayersAndBios(trx);
    await seedAwardsAndChampionships(trx, ctx);
    await seedFranchisesAndStories(trx, ctx);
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
