import { type Kysely, sql } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await sql`ALTER TABLE games ALTER COLUMN scheduled_at TYPE timestamptz USING scheduled_at AT TIME ZONE 'America/Buenos_Aires'`.execute(
    db,
  );
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await sql`ALTER TABLE games ALTER COLUMN scheduled_at TYPE timestamp`.execute(
    db,
  );
}
