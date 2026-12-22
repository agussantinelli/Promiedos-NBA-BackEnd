import { sql, type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('players')
    .addColumn('is_active', 'boolean', (col) => col.notNull().defaultTo(true))
    .addColumn('era', 'varchar(10)', (col) => col.notNull().defaultTo('NBA'))
    .execute();

  await db.schema
    .createIndex('players_is_active_idx')
    .on('players')
    .column('is_active')
    .execute();

  await db.schema
    .createTable('awards')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('player_id', 'integer', (col) =>
      col.notNull().references('players.id').onDelete('cascade'),
    )
    .addColumn('team_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .addColumn('season_id', 'integer', (col) =>
      col.references('seasons.id').onDelete('set null'),
    )
    .addColumn('award_type', 'varchar(20)', (col) => col.notNull())
    .addColumn('award_year', 'integer', (col) => col.notNull())
    .addColumn('induction_year', 'integer')
    .addColumn('notes', 'varchar(255)')
    .addColumn('created_at', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createIndex('awards_type_season_idx')
    .on('awards')
    .columns(['award_type', 'season_id'])
    .execute();

  await db.schema
    .createIndex('awards_player_type_idx')
    .on('awards')
    .columns(['player_id', 'award_type'])
    .execute();

  await db.schema
    .createIndex('awards_team_idx')
    .on('awards')
    .column('team_id')
    .execute();

  await db.schema
    .createTable('historical_records')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('player_id', 'integer', (col) =>
      col.references('players.id').onDelete('cascade'),
    )
    .addColumn('team_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .addColumn('category', 'varchar(40)', (col) => col.notNull())
    .addColumn('title', 'varchar(160)', (col) => col.notNull())
    .addColumn('description', 'text', (col) => col.notNull())
    .addColumn('record_value', 'varchar(80)')
    .addColumn('record_year', 'integer')
    .addColumn('created_at', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createTable('championships')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('league', 'varchar(10)', (col) => col.notNull())
    .addColumn('year', 'integer', (col) => col.notNull())
    .addColumn('franchise_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .addColumn('team_name_at_time', 'varchar(100)', (col) => col.notNull())
    .addColumn('runner_up_franchise_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .addColumn('runner_up_name', 'varchar(100)', (col) => col.notNull())
    .addColumn('series_score', 'varchar(20)', (col) => col.notNull())
    .addColumn('coach_name', 'varchar(100)')
    .addColumn('finals_mvp_player_id', 'integer', (col) =>
      col.references('players.id').onDelete('set null'),
    )
    .addColumn('created_at', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createIndex('championships_league_year_unique_idx')
    .on('championships')
    .columns(['league', 'year'])
    .unique()
    .execute();

  await sql`CREATE INDEX championships_league_year_desc_idx ON championships (league, year DESC)`.execute(
    db,
  );

  await db.schema
    .createTable('championship_lineups')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('championship_id', 'integer', (col) =>
      col.notNull().references('championships.id').onDelete('cascade'),
    )
    .addColumn('player_id', 'integer', (col) =>
      col.notNull().references('players.id').onDelete('cascade'),
    )
    .addColumn('position', 'varchar(5)', (col) => col.notNull())
    .addColumn('is_finals_mvp', 'boolean', (col) =>
      col.notNull().defaultTo(false),
    )
    .execute();

  await db.schema
    .createIndex('championship_lineups_champ_player_unique_idx')
    .on('championship_lineups')
    .columns(['championship_id', 'player_id'])
    .unique()
    .execute();

  await db.schema
    .createTable('team_hall_of_fame')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('player_id', 'integer', (col) =>
      col.notNull().references('players.id').onDelete('cascade'),
    )
    .addColumn('induction_year', 'integer', (col) => col.notNull())
    .addColumn('role_summary', 'varchar(200)')
    .execute();

  await db.schema
    .createIndex('team_hof_team_player_unique_idx')
    .on('team_hall_of_fame')
    .columns(['team_id', 'player_id'])
    .unique()
    .execute();

  await db.schema
    .createIndex('team_hof_team_year_idx')
    .on('team_hall_of_fame')
    .columns(['team_id', 'induction_year'])
    .execute();

  await db.schema
    .createTable('daily_facts')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('month', 'integer', (col) => col.notNull())
    .addColumn('day', 'integer', (col) => col.notNull())
    .addColumn('year', 'integer')
    .addColumn('league', 'varchar(10)', (col) => col.notNull().defaultTo('NBA'))
    .addColumn('title', 'varchar(180)', (col) => col.notNull())
    .addColumn('description', 'text', (col) => col.notNull())
    .addColumn('related_team_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .addColumn('related_player_id', 'integer', (col) =>
      col.references('players.id').onDelete('set null'),
    )
    .execute();

  await db.schema
    .createIndex('daily_facts_month_day_idx')
    .on('daily_facts')
    .columns(['month', 'day'])
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable('daily_facts').ifExists().execute();
  await db.schema.dropTable('team_hall_of_fame').ifExists().execute();
  await db.schema.dropTable('championship_lineups').ifExists().execute();
  await db.schema.dropTable('championships').ifExists().execute();
  await db.schema.dropTable('historical_records').ifExists().execute();
  await db.schema.dropTable('awards').ifExists().execute();
  await db.schema.dropIndex('players_is_active_idx').ifExists().execute();
  await db.schema
    .alterTable('players')
    .dropColumn('era')
    .dropColumn('is_active')
    .execute();
}
