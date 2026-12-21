import { type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropIndex('games_external_id_uq').ifExists().execute();
  await db.schema
    .createIndex('games_external_id_uq')
    .on('games')
    .column('external_id')
    .unique()
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropIndex('games_external_id_uq').ifExists().execute();
}
