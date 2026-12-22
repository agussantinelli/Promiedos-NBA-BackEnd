import { type Kysely, sql } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable('teams')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('name', 'text', (col) => col.notNull())
    .addColumn('abbreviation', 'text', (col) => col.notNull().unique())
    .addColumn('city', 'text', (col) => col.notNull())
    .addColumn('conference', 'text', (col) => col.notNull())
    .addColumn('division', 'text', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`now()`).notNull(),
    )
    .execute();

  await db.schema
    .createTable('players')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('first_name', 'text', (col) => col.notNull())
    .addColumn('last_name', 'text', (col) => col.notNull())
    .addColumn('team_id', 'integer', (col) => col.references('teams.id'))
    .addColumn('position', 'text')
    .addColumn('jersey_number', 'integer')
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`now()`).notNull(),
    )
    .execute();

  await db.schema
    .createTable('games')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('home_team_id', 'integer', (col) =>
      col.references('teams.id').notNull(),
    )
    .addColumn('away_team_id', 'integer', (col) =>
      col.references('teams.id').notNull(),
    )
    .addColumn('home_score', 'integer')
    .addColumn('away_score', 'integer')
    .addColumn('status', 'text', (col) => col.notNull().defaultTo('scheduled'))
    .addColumn('scheduled_at', 'timestamp', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) =>
      col.defaultTo(sql`now()`).notNull(),
    )
    .execute();

  await db.schema
    .createTable('player_stats')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('player_id', 'integer', (col) =>
      col.references('players.id').notNull(),
    )
    .addColumn('game_id', 'integer', (col) =>
      col.references('games.id').notNull(),
    )
    .addColumn('points', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('rebounds', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('assists', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('steals', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('blocks', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('minutes', 'real', (col) => col.notNull().defaultTo(0))
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable('player_stats').execute();
  await db.schema.dropTable('games').execute();
  await db.schema.dropTable('players').execute();
  await db.schema.dropTable('teams').execute();
}
