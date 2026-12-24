import { CamelCasePlugin, Kysely, sql } from 'kysely';
import { PostgresJSDialect } from 'kysely-postgres-js';
import postgres from 'postgres';
import { loadEnv } from '../utils/env';
import type { Database } from './schema';

let cachedPgClient: ReturnType<typeof postgres> | undefined;
let cachedDb: Kysely<Database> | undefined;

export function getPgClient() {
  if (!cachedPgClient) {
    const env = loadEnv();
    cachedPgClient = postgres(env.databaseUrl);
  }
  return cachedPgClient;
}

export function getDb(): Kysely<Database> {
  if (!cachedDb) {
    cachedDb = new Kysely<Database>({
      dialect: new PostgresJSDialect({
        postgres: getPgClient(),
      }),
      plugins: [new CamelCasePlugin()],
    });
  }
  return cachedDb;
}

export async function checkDatabaseReady(): Promise<boolean> {
  try {
    await sql`SELECT 1`.execute(getDb());
    return true;
  } catch {
    return false;
  }
}
