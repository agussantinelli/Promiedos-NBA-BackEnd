export interface RateLimitOptions {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimiter {
  consume(key: string, now?: number): RateLimitResult;
  reset(): void;
}

export function resolveClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) {
    return realIp;
  }

  return 'unknown';
}

export function createRateLimiter(options: RateLimitOptions): RateLimiter {
  const buckets = new Map<string, RateLimitBucket>();

  function pruneExpired(now: number): void {
    if (buckets.size < 1000) {
      return;
    }
    for (const [key, bucket] of buckets.entries()) {
      if (bucket.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }

  return {
    consume(key: string, now = Date.now()): RateLimitResult {
      pruneExpired(now);
      const existing = buckets.get(key);

      if (!existing || existing.resetAt <= now) {
        buckets.set(key, {
          count: 1,
          resetAt: now + options.windowMs,
        });
        return {
          allowed: true,
          limit: options.maxRequests,
          remaining: Math.max(0, options.maxRequests - 1),
          retryAfterSeconds: 0,
        };
      }

      if (existing.count >= options.maxRequests) {
        const retryAfterMs = Math.max(1000, existing.resetAt - now);
        return {
          allowed: false,
          limit: options.maxRequests,
          remaining: 0,
          retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
        };
      }

      existing.count += 1;
      return {
        allowed: true,
        limit: options.maxRequests,
        remaining: Math.max(0, options.maxRequests - existing.count),
        retryAfterSeconds: 0,
      };
    },

    reset(): void {
      buckets.clear();
    },
  };
}
