import { describe, expect, it } from 'bun:test';
import { ExternalHttpError, fetchExternalJson } from '../http-client';

describe('fetchExternalJson', () => {
  it('returns parsed JSON on first successful attempt', async () => {
    const result = await fetchExternalJson<{ ok: boolean }>(
      'https://api.example.com/data',
      {
        fetchFn: async () =>
          new Response(JSON.stringify({ ok: true }), { status: 200 }),
      },
    );

    expect(result).toEqual({ ok: true });
  });

  it('retries on 429 respecting Retry-After header and succeeds', async () => {
    let calls = 0;
    const delays: number[] = [];

    const result = await fetchExternalJson<{ items: number[] }>(
      'https://api.example.com/rate',
      {
        maxRetries: 2,
        sleepFn: async (ms) => {
          delays.push(ms);
        },
        fetchFn: async () => {
          calls++;
          if (calls === 1) {
            return new Response('rate limited', {
              status: 429,
              headers: { 'Retry-After': '2' },
            });
          }
          return new Response(JSON.stringify({ items: [1, 2] }), {
            status: 200,
          });
        },
      },
    );

    expect(calls).toBe(2);
    expect(delays).toEqual([2000]);
    expect(result).toEqual({ items: [1, 2] });
  });

  it('retries on 503 with exponential backoff + jitter and throws after maxRetries', async () => {
    let calls = 0;
    const delays: number[] = [];

    await expect(
      fetchExternalJson('https://api.example.com/down', {
        maxRetries: 2,
        baseDelayMs: 100,
        randomFn: () => 0.5,
        sleepFn: async (ms) => {
          delays.push(ms);
        },
        fetchFn: async () => {
          calls++;
          return new Response('unavailable', { status: 503 });
        },
      }),
    ).rejects.toBeInstanceOf(ExternalHttpError);

    expect(calls).toBe(3);
    expect(delays).toEqual([150, 250]);
  });

  it('does not retry on 404 client errors', async () => {
    let calls = 0;

    await expect(
      fetchExternalJson('https://api.example.com/missing', {
        maxRetries: 3,
        fetchFn: async () => {
          calls++;
          return new Response('not found', { status: 404 });
        },
      }),
    ).rejects.toThrow('External HTTP error 404');

    expect(calls).toBe(1);
  });

  it('retries on network/timeout errors and propagates when exhausted', async () => {
    let calls = 0;
    const delays: number[] = [];

    await expect(
      fetchExternalJson('https://api.example.com/timeout', {
        maxRetries: 1,
        baseDelayMs: 50,
        randomFn: () => 0,
        sleepFn: async (ms) => {
          delays.push(ms);
        },
        fetchFn: async () => {
          calls++;
          throw new DOMException('The operation timed out', 'TimeoutError');
        },
      }),
    ).rejects.toThrow('The operation timed out');

    expect(calls).toBe(2);
    expect(delays).toEqual([50]);
  });
});
