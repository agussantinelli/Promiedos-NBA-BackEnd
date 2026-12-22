import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { gamesRoutes } from './routes/games';
import { historyRoutes } from './routes/history';
import { newsRoutes } from './routes/news';
import { playersRoutes } from './routes/players';
import { standingsRoutes } from './routes/standings';
import { statsRoutes } from './routes/stats';
import { teamsRoutes } from './routes/teams';
import { AppError } from './utils/errors';
import type { AppEnv } from './utils/env';
import { createLogger } from './utils/logger';

export function createApp(env: Pick<AppEnv, 'corsOrigin' | 'nodeEnv'>) {
  const allowedOrigins = env.corsOrigin
    .split(',')
    .map((origin) => origin.trim());
  const logger = createLogger(env.nodeEnv);

  return new Elysia()
    .use(
      cors({
        origin: env.corsOrigin === '*' ? true : allowedOrigins,
      }),
    )
    .derive(({ request, set }) => {
      const requestId =
        request.headers.get('x-request-id')?.trim() || crypto.randomUUID();
      set.headers['x-request-id'] = requestId;
      return {
        requestId,
        startedAt: performance.now(),
      };
    })
    .onAfterHandle(({ request, set, requestId, startedAt }) => {
      if (
        !request.headers.get('origin') &&
        !set.headers['access-control-allow-origin']
      ) {
        set.headers['access-control-allow-origin'] =
          env.corsOrigin === '*' ? '*' : (allowedOrigins[0] ?? '*');
      }

      const durationMs =
        Math.round((performance.now() - startedAt) * 100) / 100;
      logger.info(
        {
          requestId,
          method: request.method,
          path: new URL(request.url).pathname,
          statusCode: typeof set.status === 'number' ? set.status : 200,
          durationMs,
        },
        'Request completed',
      );
    })
    .onError(({ code, error, set, request, requestId }) => {
      const method = request.method;
      const path = new URL(request.url).pathname;

      if (error instanceof AppError) {
        set.status = error.statusCode;
        logger.warn(
          {
            requestId,
            method,
            path,
            statusCode: error.statusCode,
            errorCode: error.code,
          },
          error.message,
        );
        return {
          statusCode: error.statusCode,
          error: error.code,
          message: error.message,
          requestId,
        };
      }

      if (code === 'VALIDATION') {
        set.status = 400;
        logger.warn(
          { requestId, method, path, statusCode: 400 },
          'Invalid request parameters',
        );
        return {
          statusCode: 400,
          error: 'VALIDATION_ERROR',
          message: 'Invalid request parameters',
          requestId,
        };
      }

      if (code === 'NOT_FOUND') {
        set.status = 404;
        logger.warn(
          { requestId, method, path, statusCode: 404 },
          'Route not found',
        );
        return {
          statusCode: 404,
          error: 'NOT_FOUND',
          message: 'Route not found',
          requestId,
        };
      }

      set.status = 500;
      logger.error(
        { requestId, method, path, statusCode: 500, err: error },
        'Unhandled server error',
      );
      return {
        statusCode: 500,
        error: 'INTERNAL_SERVER_ERROR',
        message:
          env.nodeEnv === 'production' ? 'Unexpected error' : String(error),
        requestId,
      };
    })
    .get('/health', () => ({ status: 'ok' }))
    .use(teamsRoutes)
    .use(gamesRoutes)
    .use(newsRoutes)
    .use(playersRoutes)
    .use(standingsRoutes)
    .use(statsRoutes)
    .use(historyRoutes);
}
