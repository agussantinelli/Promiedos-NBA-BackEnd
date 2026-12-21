import { afterEach, describe, expect, it, setSystemTime } from 'bun:test';
import { BadRequestError } from '../errors';
import { getNbaDayUtcRange, getNbaTodayDateString } from '../nba-date';

describe('nba-date', () => {
  afterEach(() => {
    setSystemTime();
  });

  it('resolves date in America/Argentina/Buenos_Aires when UTC is already next day', () => {
    setSystemTime(new Date('2026-01-15T02:30:00.000Z'));

    expect(getNbaTodayDateString()).toBe('2026-01-14');
  });

  it('resolves date in America/Argentina/Buenos_Aires after local midnight', () => {
    setSystemTime(new Date('2026-12-21T04:20:00.000Z'));

    expect(getNbaTodayDateString()).toBe('2026-12-21');
  });

  it('computes 24h UTC range for Argentina UTC-3 date', () => {
    const { start, end } = getNbaDayUtcRange('2026-01-15');

    expect(start.toISOString()).toBe('2026-01-15T03:00:00.000Z');
    expect(end.toISOString()).toBe('2026-01-16T03:00:00.000Z');
  });

  it('handles year rollover and leap-day validation', () => {
    const yearEnd = getNbaDayUtcRange('2026-12-31');
    expect(yearEnd.start.toISOString()).toBe('2026-12-31T03:00:00.000Z');
    expect(yearEnd.end.toISOString()).toBe('2027-01-01T03:00:00.000Z');

    const leapDay = getNbaDayUtcRange('2024-02-29');
    expect(leapDay.start.toISOString()).toBe('2024-02-29T03:00:00.000Z');
    expect(() => getNbaDayUtcRange('2025-02-29')).toThrow(BadRequestError);
  });

  it('throws BadRequestError on malformed date string', () => {
    expect(() => getNbaDayUtcRange('2026/01/15')).toThrow(BadRequestError);
  });

  it('throws BadRequestError on non-existent calendar date', () => {
    expect(() => getNbaDayUtcRange('2026-02-30')).toThrow(BadRequestError);
  });
});
