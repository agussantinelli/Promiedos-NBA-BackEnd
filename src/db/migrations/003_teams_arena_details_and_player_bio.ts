import { type Kysely, sql } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('teams')
    .addColumn('nickname', 'text')
    .addColumn('head_coach', 'text')
    .addColumn('arena_capacity', 'integer')
    .addColumn('arena_opened_year', 'integer')
    .addColumn('arena_address', 'text')
    .addColumn('latitude', 'double precision')
    .addColumn('longitude', 'double precision')
    .addColumn('is_nba_cup_winner', 'boolean', (col) =>
      col.notNull().defaultTo(false),
    )
    .execute();

  await db.schema
    .alterTable('players')
    .addColumn('birth_date', 'text')
    .addColumn('height', 'text')
    .execute();

  await db.schema
    .alterTable('games')
    .addColumn('external_id', 'text')
    .execute();

  await db.schema
    .createIndex('games_external_id_uq')
    .on('games')
    .column('external_id')
    .unique()
    .where(sql.ref('external_id'), 'is not', null)
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropIndex('games_external_id_uq').ifExists().execute();
  await db.schema.alterTable('games').dropColumn('external_id').execute();
  await db.schema
    .alterTable('players')
    .dropColumn('height')
    .dropColumn('birth_date')
    .execute();
  await db.schema
    .alterTable('teams')
    .dropColumn('is_nba_cup_winner')
    .dropColumn('longitude')
    .dropColumn('latitude')
    .dropColumn('arena_address')
    .dropColumn('arena_opened_year')
    .dropColumn('arena_capacity')
    .dropColumn('head_coach')
    .dropColumn('nickname')
    .execute();
}
