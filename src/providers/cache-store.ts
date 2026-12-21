export interface CacheStore {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T, ttlMs: number): void;
  delete(key: string): void;
  clear(): void;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

export const CACHE_TTL_MS = {
  LIVE_GAMES: 20_000,
  TODAY_GAMES: 60_000,
  PAST_GAMES: 86_400_000,
  STANDINGS: 300_000,
  NEWS: 300_000,
  TEAMS: 21_600_000,
  HISTORY: 86_400_000,
} as const;

export class MemoryCacheStore implements CacheStore {
  private readonly entries = new Map<string, CacheEntry<unknown>>();
  private readonly maxEntries: number;
  private readonly nowFn: () => number;

  constructor(maxEntries = 500, nowFn: () => number = () => Date.now()) {
    this.maxEntries = maxEntries;
    this.nowFn = nowFn;
  }

  get<T>(key: string): T | null {
    const entry = this.entries.get(key);
    if (!entry) {
      return null;
    }

    if (this.nowFn() >= entry.expiresAt) {
      this.entries.delete(key);
      return null;
    }

    this.entries.delete(key);
    this.entries.set(key, entry);
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs: number): void {
    if (ttlMs <= 0) {
      this.entries.delete(key);
      return;
    }

    if (this.entries.has(key)) {
      this.entries.delete(key);
    } else if (this.entries.size >= this.maxEntries) {
      const oldestKey = this.entries.keys().next().value;
      if (oldestKey !== undefined) {
        this.entries.delete(oldestKey);
      }
    }

    this.entries.set(key, {
      value,
      expiresAt: this.nowFn() + ttlMs,
    });
  }

  delete(key: string): void {
    this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }

  size(): number {
    return this.entries.size;
  }
}

export const defaultCacheStore = new MemoryCacheStore();
