import { describe, expect, it } from 'bun:test';
import { MemoryCacheStore } from '../cache-store';

describe('MemoryCacheStore', () => {
  it('stores and retrieves values before TTL expiration', () => {
    let now = 1_000;
    const cache = new MemoryCacheStore(10, () => now);

    cache.set('games:live', { count: 3 }, 5_000);
    expect(cache.get<{ count: number }>('games:live')).toEqual({ count: 3 });

    now += 4_999;
    expect(cache.get<{ count: number }>('games:live')).toEqual({ count: 3 });
  });

  it('invalidates entries once TTL has elapsed', () => {
    let now = 1_000;
    const cache = new MemoryCacheStore(10, () => now);

    cache.set('standings', ['BOS'], 1_000);
    now += 1_000;

    expect(cache.get('standings')).toBeNull();
    expect(cache.size()).toBe(0);
  });

  it('evicts the least recently used entry when capacity is reached', () => {
    const cache = new MemoryCacheStore(2, () => 1_000);

    cache.set('a', 1, 10_000);
    cache.set('b', 2, 10_000);
    expect(cache.get('a')).toBe(1);

    cache.set('c', 3, 10_000);
    expect(cache.get('b')).toBeNull();
    expect(cache.get('a')).toBe(1);
    expect(cache.get('c')).toBe(3);
  });

  it('deletes and clears keys cleanly', () => {
    const cache = new MemoryCacheStore(10, () => 1_000);
    cache.set('k1', 'v1', 5_000);
    cache.set('k2', 'v2', 5_000);

    cache.delete('k1');
    expect(cache.get('k1')).toBeNull();
    expect(cache.get('k2')).toBe('v2');

    cache.clear();
    expect(cache.size()).toBe(0);
  });

  it('ignores entries with non-positive TTL', () => {
    const cache = new MemoryCacheStore(10, () => 1_000);
    cache.set('zero', 'value', 0);
    expect(cache.get('zero')).toBeNull();
  });
});
