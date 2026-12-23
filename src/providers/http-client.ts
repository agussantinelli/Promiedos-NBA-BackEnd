export type FetchLike = (
  input: string | URL | Request,
  init?: RequestInit,
) => Promise<Response>;

export interface HttpClientOptions {
  timeoutMs?: number;
  maxRetries?: number;
  baseDelayMs?: number;
  headers?: Record<string, string>;
  fetchFn?: FetchLike;
  sleepFn?: (ms: number) => Promise<void>;
  randomFn?: () => number;
}

export class ExternalHttpError extends Error {
  readonly status: number;
  readonly url: string;

  constructor(url: string, status: number, message?: string) {
    super(message ?? `External HTTP error ${status} for ${url}`);
    this.name = 'ExternalHttpError';
    this.status = status;
    this.url = url;
  }
}

const RETRYABLE_STATUS_CODES = new Set([429, 502, 503, 504]);
const DEFAULT_TIMEOUT_MS = 8000;
const DEFAULT_MAX_RETRIES = 3;
const DEFAULT_BASE_DELAY_MS = 300;

function defaultSleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseRetryAfterMs(headerValue: string | null): number | null {
  if (!headerValue) {
    return null;
  }
  const seconds = Number(headerValue);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return seconds * 1000;
  }
  const dateMs = Date.parse(headerValue);
  if (Number.isFinite(dateMs)) {
    return Math.max(0, dateMs - Date.now());
  }
  return null;
}

function computeDelayMs(
  attempt: number,
  baseDelayMs: number,
  retryAfterMs: number | null,
  randomFn: () => number,
): number {
  if (retryAfterMs !== null) {
    return retryAfterMs;
  }
  const exponential = baseDelayMs * 2 ** attempt;
  const jitter = Math.floor(randomFn() * baseDelayMs);
  return exponential + jitter;
}

async function fetchWithRetry(
  url: string,
  init: RequestInit,
  options: HttpClientOptions,
): Promise<Response> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxRetries = options.maxRetries ?? DEFAULT_MAX_RETRIES;
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_BASE_DELAY_MS;
  const fetchFn = options.fetchFn ?? fetch;
  const sleepFn = options.sleepFn ?? defaultSleep;
  const randomFn = options.randomFn ?? Math.random;

  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetchFn(url, {
        ...init,
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (response.ok) {
        return response;
      }

      if (
        !RETRYABLE_STATUS_CODES.has(response.status) ||
        attempt === maxRetries
      ) {
        throw new ExternalHttpError(url, response.status);
      }

      const retryAfterMs = parseRetryAfterMs(
        response.headers.get('Retry-After'),
      );
      await sleepFn(
        computeDelayMs(attempt, baseDelayMs, retryAfterMs, randomFn),
      );
    } catch (error) {
      if (
        error instanceof ExternalHttpError &&
        !RETRYABLE_STATUS_CODES.has(error.status)
      ) {
        throw error;
      }
      lastError = error;
      if (attempt === maxRetries) {
        throw error;
      }
      await sleepFn(computeDelayMs(attempt, baseDelayMs, null, randomFn));
    }
  }

  throw lastError;
}

export async function fetchExternalJson<T>(
  url: string,
  options: HttpClientOptions = {},
): Promise<T> {
  const response = await fetchWithRetry(
    url,
    {
      headers: {
        Accept: 'application/json',
        ...options.headers,
      },
    },
    options,
  );
  return (await response.json()) as T;
}

export async function fetchExternalText(
  url: string,
  options: HttpClientOptions = {},
): Promise<string> {
  const response = await fetchWithRetry(
    url,
    { headers: { Accept: 'application/rss+xml, application/xml, text/xml' } },
    options,
  );
  return response.text();
}
