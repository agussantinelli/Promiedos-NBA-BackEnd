import { sql, type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable('iconic_squads')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('slug', 'varchar(120)', (col) => col.notNull().unique())
    .addColumn('team_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .addColumn('league', 'varchar(10)', (col) => col.notNull().defaultTo('NBA'))
    .addColumn('season_label', 'varchar(20)', (col) => col.notNull())
    .addColumn('year', 'integer', (col) => col.notNull())
    .addColumn('era', 'varchar(20)', (col) => col.notNull())
    .addColumn('nickname', 'varchar(120)', (col) => col.notNull())
    .addColumn('team_name_at_time', 'varchar(120)', (col) => col.notNull())
    .addColumn('regular_season_record', 'varchar(20)', (col) => col.notNull())
    .addColumn('playoff_result', 'varchar(120)', (col) => col.notNull())
    .addColumn('won_championship', 'boolean', (col) =>
      col.notNull().defaultTo(false),
    )
    .addColumn('coach_name', 'varchar(120)', (col) => col.notNull())
    .addColumn('starting_lineup', 'jsonb', (col) =>
      col.notNull().defaultTo(sql`'[]'::jsonb`),
    )
    .addColumn('sixth_man', 'varchar(120)')
    .addColumn('legacy_summary', 'text', (col) => col.notNull())
    .addColumn('signature_moment', 'text', (col) => col.notNull())
    .addColumn('featured', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('created_at', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createIndex('idx_iconic_squads_era_year')
    .ifNotExists()
    .on('iconic_squads')
    .columns(['era', 'year'])
    .execute();

  await db.schema
    .createIndex('idx_iconic_squads_team_id')
    .ifNotExists()
    .on('iconic_squads')
    .column('team_id')
    .execute();

  await db.schema
    .createTable('franchise_legends')
    .ifNotExists()
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('player_id', 'integer', (col) =>
      col.notNull().references('players.id').onDelete('cascade'),
    )
    .addColumn('rank', 'smallint', (col) => col.notNull())
    .addColumn('years_with_team', 'varchar(40)', (col) => col.notNull())
    .addColumn('stats_summary', 'varchar(160)', (col) => col.notNull())
    .addColumn('achievements', 'jsonb', (col) =>
      col.notNull().defaultTo(sql`'[]'::jsonb`),
    )
    .addColumn('bio_summary', 'text', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addUniqueConstraint('uq_franchise_legends_team_rank', ['team_id', 'rank'])
    .addUniqueConstraint('uq_franchise_legends_team_player', [
      'team_id',
      'player_id',
    ])
    .execute();

  await db.schema
    .createIndex('idx_franchise_legends_team_rank')
    .ifNotExists()
    .on('franchise_legends')
    .columns(['team_id', 'rank'])
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable('franchise_legends').ifExists().execute();
  await db.schema.dropTable('iconic_squads').ifExists().execute();
}
