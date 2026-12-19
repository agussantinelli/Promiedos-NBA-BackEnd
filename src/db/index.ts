import { CamelCasePlugin, Kysely } from 'kysely';
import { PostgresJSDialect } from 'kysely-postgres-js';
import postgres from 'postgres';
import type { Database } from './schema';

export const pgClient = postgres(process.env.DATABASE_URL!);

export const db = new Kysely<Database>({
  dialect: new PostgresJSDialect({
    postgres: pgClient,
  }),
  plugins: [new CamelCasePlugin()],
});
