import { createApp } from './app';
import { getPgClient } from './db';
import { loadEnv } from './utils/env';

const env = loadEnv();
const app = createApp(env).listen({ port: env.port, hostname: env.host });

console.log(`Promiedos-NBA BackEnd running at http://${app.server?.hostname}:${app.server?.port}`);

async function shutdown(): Promise<void> {
  await app.stop();
  await getPgClient().end();
  process.exit(0);
}

process.on('SIGINT', () => {
  void shutdown();
});

process.on('SIGTERM', () => {
  void shutdown();
});
