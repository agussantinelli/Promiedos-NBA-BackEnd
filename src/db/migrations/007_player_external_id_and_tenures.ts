import { type Kysely, sql } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('players')
    .addColumn('external_id', 'text')
    .execute();

  await db.schema
    .createIndex('players_external_id_uq')
    .on('players')
    .column('external_id')
    .unique()
    .execute();

  await db.schema
    .createTable('player_team_tenures')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('player_id', 'integer', (col) =>
      col.references('players.id').notNull(),
    )
    .addColumn('team_id', 'integer', (col) =>
      col.references('teams.id').notNull(),
    )
    .addColumn('jersey_number', 'integer')
    .addColumn('position', 'text')
    .addColumn('is_active', 'boolean', (col) => col.notNull().defaultTo(true))
    .addColumn('joined_at', 'timestamptz', (col) =>
      col.defaultTo(sql`now()`).notNull(),
    )
    .addColumn('left_at', 'timestamptz')
    .execute();

  await db.schema
    .createIndex('tenures_team_active_idx')
    .on('player_team_tenures')
    .columns(['team_id', 'is_active'])
    .execute();

  await db.schema
    .createIndex('tenures_player_active_idx')
    .on('player_team_tenures')
    .columns(['player_id', 'is_active'])
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropIndex('tenures_player_active_idx').ifExists().execute();
  await db.schema.dropIndex('tenures_team_active_idx').ifExists().execute();
  await db.schema.dropTable('player_team_tenures').ifExists().execute();
  await db.schema.dropIndex('players_external_id_uq').ifExists().execute();
  await db.schema.alterTable('players').dropColumn('external_id').execute();
}
