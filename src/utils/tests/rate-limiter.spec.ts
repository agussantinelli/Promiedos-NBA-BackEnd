import { describe, expect, it } from 'bun:test';
import { createRateLimiter, resolveClientIp } from '../rate-limiter';

describe('resolveClientIp', () => {
  it('extracts the first IP from x-forwarded-for', () => {
    const request = new Request('http://localhost/health', {
      headers: { 'x-forwarded-for': '203.0.113.10, 10.0.0.1' },
    });

    expect(resolveClientIp(request)).toBe('203.0.113.10');
  });

  it('falls back to x-real-ip and unknown when headers are absent', () => {
    const withRealIp = new Request('http://localhost/health', {
      headers: { 'x-real-ip': '198.51.100.7' },
    });
    const withoutHeaders = new Request('http://localhost/health');

    expect(resolveClientIp(withRealIp)).toBe('198.51.100.7');
    expect(resolveClientIp(withoutHeaders)).toBe('unknown');
  });
});

describe('createRateLimiter', () => {
  it('allows requests up to maxRequests and blocks subsequent ones with Retry-After', () => {
    const limiter = createRateLimiter({ maxRequests: 2, windowMs: 10_000 });

    const first = limiter.consume('1.2.3.4', 1000);
    const second = limiter.consume('1.2.3.4', 2000);
    const third = limiter.consume('1.2.3.4', 3500);

    expect(first).toEqual({
      allowed: true,
      limit: 2,
      remaining: 1,
      retryAfterSeconds: 0,
    });
    expect(second).toEqual({
      allowed: true,
      limit: 2,
      remaining: 0,
      retryAfterSeconds: 0,
    });
    expect(third).toEqual({
      allowed: false,
      limit: 2,
      remaining: 0,
      retryAfterSeconds: 8,
    });
  });

  it('resets the window after windowMs has elapsed', () => {
    const limiter = createRateLimiter({ maxRequests: 1, windowMs: 5_000 });

    expect(limiter.consume('1.2.3.4', 1000).allowed).toBe(true);
    expect(limiter.consume('1.2.3.4', 2000).allowed).toBe(false);
    expect(limiter.consume('1.2.3.4', 6000).allowed).toBe(true);
  });

  it('isolates buckets per IP address', () => {
    const limiter = createRateLimiter({ maxRequests: 1, windowMs: 5_000 });

    expect(limiter.consume('10.0.0.1', 1000).allowed).toBe(true);
    expect(limiter.consume('10.0.0.2', 1000).allowed).toBe(true);
    expect(limiter.consume('10.0.0.1', 1000).allowed).toBe(false);
  });
});
