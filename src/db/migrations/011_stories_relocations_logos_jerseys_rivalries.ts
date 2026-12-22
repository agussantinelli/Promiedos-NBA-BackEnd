import { Kysely, sql } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable('historical_stories')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('slug', 'varchar(120)', (col) => col.notNull().unique())
    .addColumn('title', 'varchar(200)', (col) => col.notNull())
    .addColumn('category', 'varchar(40)', (col) => col.notNull())
    .addColumn('era', 'varchar(30)', (col) => col.notNull())
    .addColumn('league', 'varchar(10)', (col) => col.notNull())
    .addColumn('year', 'integer')
    .addColumn('summary', 'text', (col) => col.notNull())
    .addColumn('body_markdown', 'text', (col) => col.notNull())
    .addColumn('related_team_ids', 'jsonb', (col) =>
      col.notNull().defaultTo(sql`'[]'::jsonb`),
    )
    .addColumn('featured', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createIndex('idx_historical_stories_category_featured')
    .ifNotExists()
    .on('historical_stories')
    .columns(['category', 'featured'])
    .execute();

  await db.schema
    .createTable('franchise_relocations')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('order_index', 'integer', (col) => col.notNull())
    .addColumn('start_year', 'integer', (col) => col.notNull())
    .addColumn('end_year', 'integer')
    .addColumn('city', 'varchar(80)', (col) => col.notNull())
    .addColumn('team_name', 'varchar(80)', (col) => col.notNull())
    .addColumn('league_at_time', 'varchar(10)', (col) => col.notNull())
    .addColumn('arena_name', 'varchar(120)')
    .addColumn('notes', 'text')
    .addUniqueConstraint('uq_franchise_relocations_team_order', [
      'team_id',
      'order_index',
    ])
    .execute();

  await db.schema
    .createIndex('idx_franchise_relocations_team_id')
    .ifNotExists()
    .on('franchise_relocations')
    .column('team_id')
    .execute();

  await db.schema
    .createTable('franchise_logos')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('start_year', 'integer', (col) => col.notNull())
    .addColumn('end_year', 'integer')
    .addColumn('era_label', 'varchar(100)', (col) => col.notNull())
    .addColumn('logo_url', 'text', (col) => col.notNull())
    .addColumn('description', 'text', (col) => col.notNull())
    .addUniqueConstraint('uq_franchise_logos_team_start_year', [
      'team_id',
      'start_year',
    ])
    .execute();

  await db.schema
    .createIndex('idx_franchise_logos_team_id')
    .ifNotExists()
    .on('franchise_logos')
    .column('team_id')
    .execute();

  await db.schema
    .createTable('retired_jerseys')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('jersey_number', 'varchar(10)', (col) => col.notNull())
    .addColumn('honoree_name', 'varchar(100)', (col) => col.notNull())
    .addColumn('player_id', 'integer', (col) =>
      col.references('players.id').onDelete('set null'),
    )
    .addColumn('retired_year', 'integer')
    .addColumn('role', 'varchar(20)', (col) =>
      col.notNull().defaultTo('PLAYER'),
    )
    .addColumn('notes', 'text')
    .addUniqueConstraint('uq_retired_jerseys_team_number_honoree', [
      'team_id',
      'jersey_number',
      'honoree_name',
    ])
    .execute();

  await db.schema
    .createIndex('idx_retired_jerseys_team_id')
    .ifNotExists()
    .on('retired_jerseys')
    .column('team_id')
    .execute();

  await db.schema
    .createTable('franchise_rivalries')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('slug', 'varchar(120)', (col) => col.notNull().unique())
    .addColumn('first_team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('second_team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('title', 'varchar(150)', (col) => col.notNull())
    .addColumn('era_peak', 'varchar(60)', (col) => col.notNull())
    .addColumn('playoff_series_count', 'integer', (col) =>
      col.notNull().defaultTo(0),
    )
    .addColumn('summary', 'text', (col) => col.notNull())
    .addColumn('signature_moment', 'text', (col) => col.notNull())
    .execute();

  await db.schema
    .createIndex('idx_franchise_rivalries_teams')
    .ifNotExists()
    .on('franchise_rivalries')
    .columns(['first_team_id', 'second_team_id'])
    .execute();

  await db.schema
    .alterTable('championships')
    .addColumn('sixth_man_name', 'varchar(100)')
    .addColumn('sixth_man_player_id', 'integer', (col) =>
      col.references('players.id').onDelete('set null'),
    )
    .addColumn('sixth_man_notes', 'text')
    .addColumn('finals_mvp_stats', 'text')
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('championships')
    .dropColumn('finals_mvp_stats')
    .dropColumn('sixth_man_notes')
    .dropColumn('sixth_man_player_id')
    .dropColumn('sixth_man_name')
    .execute();

  await db.schema.dropTable('franchise_rivalries').ifExists().execute();
  await db.schema.dropTable('retired_jerseys').ifExists().execute();
  await db.schema.dropTable('franchise_logos').ifExists().execute();
  await db.schema.dropTable('franchise_relocations').ifExists().execute();
  await db.schema.dropTable('historical_stories').ifExists().execute();
}
