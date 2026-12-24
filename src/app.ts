import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { checkDatabaseReady } from './db';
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
import {
  createRateLimiter,
  resolveClientIp,
  type RateLimitOptions,
} from './utils/rate-limiter';
import { createSentryClient, type SentryClient } from './utils/sentry';

export interface CreateAppOptions {
  checkDbReady?: () => Promise<boolean>;
  rateLimit?: RateLimitOptions;
  sentryClient?: SentryClient;
}

type AppCreateEnv = Pick<AppEnv, 'corsOrigin' | 'nodeEnv'> &
  Partial<Pick<AppEnv, 'rateLimitMax' | 'rateLimitWindowMs' | 'sentryDsn'>>;

function applySecurityHeaders(
  headers: Record<string, string | number | undefined>,
): void {
  headers['x-content-type-options'] = 'nosniff';
  headers['x-frame-options'] = 'DENY';
  headers['referrer-policy'] = 'strict-origin-when-cross-origin';
  headers['strict-transport-security'] =
    'max-age=31536000; includeSubDomains';
}

export function createApp(env: AppCreateEnv, options: CreateAppOptions = {}) {
  const allowedOrigins = env.corsOrigin
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
  const logger = createLogger(env.nodeEnv);
  const checkDbReady = options.checkDbReady ?? checkDatabaseReady;
  const rateLimiter = createRateLimiter(
    options.rateLimit ?? {
      maxRequests: env.rateLimitMax ?? 120,
      windowMs: env.rateLimitWindowMs ?? 60_000,
    },
  );
  const sentry =
    options.sentryClient ??
    createSentryClient(env.sentryDsn ?? null, env.nodeEnv);

  return new Elysia()
    .use(
      cors({
        origin: env.corsOrigin === '*' ? true : allowedOrigins,
      }),
    )
    .onRequest(({ request, set }) => {
      const requestId =
        request.headers.get('x-request-id')?.trim() || crypto.randomUUID();
      set.headers['x-request-id'] = requestId;

      const pathname = new URL(request.url).pathname;
      if (!pathname.startsWith('/api')) {
        return;
      }

      const result = rateLimiter.consume(resolveClientIp(request));
      set.headers['x-ratelimit-limit'] = String(result.limit);
      set.headers['x-ratelimit-remaining'] = String(result.remaining);

      if (!result.allowed) {
        logger.warn(
          {
            requestId,
            method: request.method,
            path: pathname,
            statusCode: 429,
          },
          'Rate limit exceeded',
        );
        return new Response(
          JSON.stringify({
            statusCode: 429,
            error: 'TOO_MANY_REQUESTS',
            message: 'Too many requests, please try again later',
            requestId,
          }),
          {
            status: 429,
            headers: {
              'content-type': 'application/json',
              'retry-after': String(result.retryAfterSeconds),
              'x-request-id': requestId,
              'x-ratelimit-limit': String(result.limit),
              'x-ratelimit-remaining': '0',
              'x-content-type-options': 'nosniff',
              'x-frame-options': 'DENY',
              'referrer-policy': 'strict-origin-when-cross-origin',
              'strict-transport-security':
                'max-age=31536000; includeSubDomains',
            },
          },
        );
      }
    })
    .derive(({ set }) => {
      const requestId =
        typeof set.headers['x-request-id'] === 'string'
          ? set.headers['x-request-id']
          : crypto.randomUUID();
      return {
        requestId,
        startedAt: performance.now(),
      };
    })
    .onAfterHandle(({ request, set, requestId, startedAt }) => {
      applySecurityHeaders(set.headers);

      if (
        !request.headers.get('origin') &&
        !set.headers['access-control-allow-origin']
      ) {
        if (env.corsOrigin === '*') {
          set.headers['access-control-allow-origin'] = '*';
        } else if (allowedOrigins[0]) {
          set.headers['access-control-allow-origin'] = allowedOrigins[0];
        }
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
      applySecurityHeaders(set.headers);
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
      sentry.captureServerException(error, {
        requestId,
        method,
        path,
        statusCode: 500,
      });
      return {
        statusCode: 500,
        error: 'INTERNAL_SERVER_ERROR',
        message:
          env.nodeEnv === 'production' ? 'Unexpected error' : String(error),
        requestId,
      };
    })
    .get('/health', () => ({ status: 'ok' }))
    .get('/health/ready', async ({ set }) => {
      const ready = await checkDbReady();
      if (!ready) {
        set.status = 503;
        return { status: 'not_ready', database: 'down' };
      }
      return { status: 'ready', database: 'up' };
    })
    .use(teamsRoutes)
    .use(gamesRoutes)
    .use(newsRoutes)
    .use(playersRoutes)
    .use(standingsRoutes)
    .use(statsRoutes)
    .use(historyRoutes);
}

export type App = ReturnType<typeof createApp>;
