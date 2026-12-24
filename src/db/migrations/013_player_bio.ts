import type { Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('players')
    .addColumn('birth_place', 'varchar(160)')
    .addColumn('nationality', 'varchar(80)')
    .addColumn('weight', 'varchar(40)')
    .addColumn('wingspan', 'varchar(40)')
    .addColumn('draft_year', 'integer')
    .addColumn('draft_round', 'integer')
    .addColumn('draft_pick', 'integer')
    .addColumn('draft_team', 'varchar(120)')
    .addColumn('college', 'varchar(160)')
    .addColumn('experience_years', 'integer')
    .addColumn('shoots', 'varchar(20)')
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .alterTable('players')
    .dropColumn('shoots')
    .dropColumn('experience_years')
    .dropColumn('college')
    .dropColumn('draft_team')
    .dropColumn('draft_pick')
    .dropColumn('draft_round')
    .dropColumn('draft_year')
    .dropColumn('wingspan')
    .dropColumn('weight')
    .dropColumn('nationality')
    .dropColumn('birth_place')
    .execute();
}
