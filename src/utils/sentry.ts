import * as Sentry from '@sentry/bun';
import type { NodeEnv } from './env';

export interface SentryCaptureContext {
  requestId?: string;
  method?: string;
  path?: string;
  statusCode?: number;
}

export interface SentryAdapter {
  init(options: { dsn: string; environment: string }): void;
  captureException(
    error: unknown,
    context: { extra: Record<string, unknown> },
  ): void;
}

const defaultAdapter: SentryAdapter = {
  init(options) {
    Sentry.init({
      dsn: options.dsn,
      environment: options.environment,
      tracesSampleRate: 0.1,
    });
  },
  captureException(error, context) {
    Sentry.captureException(error, context);
  },
};

export interface SentryClient {
  readonly enabled: boolean;
  captureServerException(error: unknown, context: SentryCaptureContext): void;
}

export function createSentryClient(
  dsn: string | null,
  nodeEnv: NodeEnv,
  adapter: SentryAdapter = defaultAdapter,
): SentryClient {
  const trimmedDsn = dsn?.trim() ?? '';
  const enabled = trimmedDsn.length > 0 && nodeEnv !== 'test';

  if (enabled) {
    adapter.init({
      dsn: trimmedDsn,
      environment: nodeEnv,
    });
  }

  return {
    enabled,
    captureServerException(error: unknown, context: SentryCaptureContext): void {
      if (!enabled) {
        return;
      }
      adapter.captureException(error, {
        extra: {
          requestId: context.requestId,
          method: context.method,
          path: context.path,
          statusCode: context.statusCode,
        },
      });
    },
  };
}
