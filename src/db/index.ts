import { CamelCasePlugin, Kysely } from 'kysely';
import { PostgresJSDialect } from 'kysely-postgres-js';
import postgres from 'postgres';
import { loadEnv } from '../utils/env';
import type { Database } from './schema';

const env = loadEnv();

export const pgClient = postgres(env.databaseUrl);

export const db = new Kysely<Database>({
  dialect: new PostgresJSDialect({
    postgres: pgClient,
  }),
  plugins: [new CamelCasePlugin()],
});
