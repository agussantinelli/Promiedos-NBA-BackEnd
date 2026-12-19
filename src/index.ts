import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';

const port = Number(process.env.PORT ?? 3000);
const hostname = process.env.HOST ?? '0.0.0.0';
const corsOrigin = process.env.CORS_ORIGIN ?? '*';

const app = new Elysia()
  .use(
    cors({
      origin: corsOrigin === '*' ? true : corsOrigin.split(',').map((origin) => origin.trim()),
    }),
  )
  .get('/health', () => ({ status: 'ok' }))
  .listen({ port, hostname });

console.log(`Promiedos-NBA BackEnd running at http://${app.server?.hostname}:${app.server?.port}`);
