import { sql, type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('player_stats')
    .addColumn('turnovers', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('fg_made', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('fg_attempted', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('fg3_made', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('fg3_attempted', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('ft_made', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('ft_attempted', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('plus_minus', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('started', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('team_id', 'integer', (col) =>
      col.references('teams.id').onDelete('set null'),
    )
    .execute();

  await db.schema
    .createIndex('player_stats_game_player_unique_idx')
    .on('player_stats')
    .columns(['game_id', 'player_id'])
    .unique()
    .execute();

  await db.schema
    .createTable('team_season_stats')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().references('teams.id').onDelete('cascade'),
    )
    .addColumn('season_id', 'integer', (col) =>
      col.notNull().references('seasons.id').onDelete('cascade'),
    )
    .addColumn('games_played', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('wins', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('losses', 'integer', (col) => col.notNull().defaultTo(0))
    .addColumn('ppg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('oppg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('rpg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('apg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('spg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('bpg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('tpg', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('fg_pct', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('fg3_pct', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('ft_pct', 'real', (col) => col.notNull().defaultTo(0))
    .addColumn('updated_at', 'timestamp', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createIndex('team_season_stats_team_season_unique_idx')
    .on('team_season_stats')
    .columns(['team_id', 'season_id'])
    .unique()
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable('team_season_stats').ifExists().execute();
  await db.schema
    .dropIndex('player_stats_game_player_unique_idx')
    .ifExists()
    .execute();
  await db.schema
    .alterTable('player_stats')
    .dropColumn('team_id')
    .dropColumn('started')
    .dropColumn('plus_minus')
    .dropColumn('ft_attempted')
    .dropColumn('ft_made')
    .dropColumn('fg3_attempted')
    .dropColumn('fg3_made')
    .dropColumn('fg_attempted')
    .dropColumn('fg_made')
    .dropColumn('turnovers')
    .execute();
}
