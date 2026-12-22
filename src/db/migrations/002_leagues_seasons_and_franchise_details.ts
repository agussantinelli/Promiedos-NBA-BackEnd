import { type Kysely, sql } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable('leagues')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('slug', 'text', (col) => col.notNull().unique())
    .addColumn('name', 'text', (col) => col.notNull())
    .addColumn('quarter_minutes', 'integer', (col) =>
      col.notNull().defaultTo(12),
    )
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`now()`).notNull(),
    )
    .execute();

  await db.schema
    .createTable('seasons')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('league_id', 'integer', (col) =>
      col.references('leagues.id').notNull(),
    )
    .addColumn('label', 'text', (col) => col.notNull())
    .addColumn('is_active', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`now()`).notNull(),
    )
    .execute();

  await db.schema
    .createIndex('seasons_league_label_uq')
    .on('seasons')
    .columns(['league_id', 'label'])
    .unique()
    .execute();

  await db.schema
    .alterTable('teams')
    .addColumn('league_id', 'integer', (col) => col.references('leagues.id'))
    .addColumn('founded_year', 'integer')
    .addColumn('arena', 'text')
    .addColumn('arena_image_url', 'text')
    .addColumn('primary_color', 'text')
    .addColumn('secondary_color', 'text')
    .addColumn('logo_url', 'text')
    .addColumn('championships', 'integer', (col) => col.notNull().defaultTo(0))
    .execute();

  await db.schema
    .alterTable('players')
    .addColumn('photo_url', 'text')
    .execute();

  await db.schema
    .alterTable('games')
    .addColumn('season_id', 'integer', (col) => col.references('seasons.id'))
    .addColumn('period', 'integer')
    .addColumn('clock', 'text')
    .addColumn('quarter_scores', 'jsonb')
    .execute();

  await db.schema
    .createIndex('games_scheduled_at_status_idx')
    .on('games')
    .columns(['scheduled_at', 'status'])
    .execute();

  await db.schema
    .createIndex('players_team_id_idx')
    .on('players')
    .column('team_id')
    .execute();

  await db.schema
    .createIndex('player_stats_player_game_uq')
    .on('player_stats')
    .columns(['player_id', 'game_id'])
    .unique()
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropIndex('player_stats_player_game_uq').ifExists().execute();
  await db.schema.dropIndex('players_team_id_idx').ifExists().execute();
  await db.schema
    .dropIndex('games_scheduled_at_status_idx')
    .ifExists()
    .execute();

  await db.schema
    .alterTable('games')
    .dropColumn('quarter_scores')
    .dropColumn('clock')
    .dropColumn('period')
    .dropColumn('season_id')
    .execute();

  await db.schema.alterTable('players').dropColumn('photo_url').execute();

  await db.schema
    .alterTable('teams')
    .dropColumn('championships')
    .dropColumn('logo_url')
    .dropColumn('secondary_color')
    .dropColumn('primary_color')
    .dropColumn('arena_image_url')
    .dropColumn('arena')
    .dropColumn('founded_year')
    .dropColumn('league_id')
    .execute();

  await db.schema.dropIndex('seasons_league_label_uq').ifExists().execute();
  await db.schema.dropTable('seasons').ifExists().execute();
  await db.schema.dropTable('leagues').ifExists().execute();
}
