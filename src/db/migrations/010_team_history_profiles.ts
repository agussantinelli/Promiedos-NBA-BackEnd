import { sql, type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable('team_history_profiles')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('team_id', 'integer', (col) =>
      col.notNull().unique().references('teams.id').onDelete('cascade'),
    )
    .addColumn('founded_year', 'integer', (col) => col.notNull())
    .addColumn('origin_league', 'varchar(10)', (col) => col.notNull())
    .addColumn('previous_names', 'jsonb', (col) =>
      col.notNull().defaultTo(sql`'[]'::jsonb`),
    )
    .addColumn('primary_color', 'varchar(16)', (col) => col.notNull())
    .addColumn('secondary_color', 'varchar(16)', (col) => col.notNull())
    .addColumn('accent_color', 'varchar(16)', (col) => col.notNull())
    .addColumn('rivals', 'jsonb', (col) =>
      col.notNull().defaultTo(sql`'[]'::jsonb`),
    )
    .addColumn('motto', 'varchar(120)', (col) => col.notNull())
    .addColumn('history_summary', 'text', (col) => col.notNull())
    .addColumn('idiosyncrasy', 'text', (col) => col.notNull())
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable('team_history_profiles').ifExists().execute();
}
