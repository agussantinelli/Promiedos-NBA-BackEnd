import { sql, type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('championships')
    .addColumn('roster', 'jsonb', (col) =>
      col.notNull().defaultTo(sql`'{"starters":[],"bench":[]}'::jsonb`),
    )
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.alterTable('championships').dropColumn('roster').execute();
}
