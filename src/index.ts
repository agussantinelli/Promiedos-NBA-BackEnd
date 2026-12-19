import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { loadEnv } from './utils/env';

const env = loadEnv();

const app = new Elysia()
  .use(
    cors({
      origin:
        env.corsOrigin === '*'
          ? true
          : env.corsOrigin.split(',').map((origin) => origin.trim()),
    }),
  )
  .get('/health', () => ({ status: 'ok' }))
  .listen({ port: env.port, hostname: env.host });

console.log(`Promiedos-NBA BackEnd running at http://${app.server?.hostname}:${app.server?.port}`);
