import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { gamesRoutes } from './routes/games';
import { playersRoutes } from './routes/players';
import { standingsRoutes } from './routes/standings';
import { teamsRoutes } from './routes/teams';
import { AppError } from './utils/errors';
import type { AppEnv } from './utils/env';

export function createApp(env: Pick<AppEnv, 'corsOrigin' | 'nodeEnv'>) {
  return new Elysia()
    .use(
      cors({
        origin:
          env.corsOrigin === '*'
            ? true
            : env.corsOrigin.split(',').map((origin) => origin.trim()),
      }),
    )
    .onError(({ code, error, set }) => {
      if (error instanceof AppError) {
        set.status = error.statusCode;
        return {
          statusCode: error.statusCode,
          error: error.code,
          message: error.message,
        };
      }

      if (code === 'VALIDATION') {
        set.status = 400;
        return {
          statusCode: 400,
          error: 'VALIDATION_ERROR',
          message: 'Invalid request parameters',
        };
      }

      if (code === 'NOT_FOUND') {
        set.status = 404;
        return {
          statusCode: 404,
          error: 'NOT_FOUND',
          message: 'Route not found',
        };
      }

      set.status = 500;
      return {
        statusCode: 500,
        error: 'INTERNAL_SERVER_ERROR',
        message: env.nodeEnv === 'production' ? 'Unexpected error' : String(error),
      };
    })
    .get('/health', () => ({ status: 'ok' }))
    .use(teamsRoutes)
    .use(gamesRoutes)
    .use(playersRoutes)
    .use(standingsRoutes);
}

export type App = ReturnType<typeof createApp>;
