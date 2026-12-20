import { afterEach, describe, expect, it, setSystemTime } from 'bun:test';
import { BadRequestError } from '../errors';
import { getNbaDayUtcRange, getNbaTodayDateString } from '../nba-date';

describe('nba-date', () => {
  afterEach(() => {
    setSystemTime();
  });

  it('resolves NBA date in America/New_York when UTC is already next day', () => {
    setSystemTime(new Date('2026-01-15T03:30:00.000Z'));

    expect(getNbaTodayDateString()).toBe('2026-01-14');
  });

  it('computes 24h UTC range for standard EST date', () => {
    const { start, end } = getNbaDayUtcRange('2026-01-15');

    expect(start.toISOString()).toBe('2026-01-15T05:00:00.000Z');
    expect(end.toISOString()).toBe('2026-01-16T05:00:00.000Z');
  });

  it('computes 24h UTC range for EDT summer date', () => {
    const { start, end } = getNbaDayUtcRange('2026-06-15');

    expect(start.toISOString()).toBe('2026-06-15T04:00:00.000Z');
    expect(end.toISOString()).toBe('2026-06-16T04:00:00.000Z');
  });

  it('handles DST spring-forward and fall-back transitions accurately', () => {
    const springForward = getNbaDayUtcRange('2026-03-08');
    expect(springForward.start.toISOString()).toBe('2026-03-08T05:00:00.000Z');
    expect(springForward.end.toISOString()).toBe('2026-03-09T04:00:00.000Z');

    const fallBack = getNbaDayUtcRange('2026-11-01');
    expect(fallBack.start.toISOString()).toBe('2026-11-01T04:00:00.000Z');
    expect(fallBack.end.toISOString()).toBe('2026-11-02T05:00:00.000Z');
  });

  it('handles year rollover and leap-day validation', () => {
    const yearEnd = getNbaDayUtcRange('2026-12-31');
    expect(yearEnd.start.toISOString()).toBe('2026-12-31T05:00:00.000Z');
    expect(yearEnd.end.toISOString()).toBe('2027-01-01T05:00:00.000Z');

    const leapDay = getNbaDayUtcRange('2024-02-29');
    expect(leapDay.start.toISOString()).toBe('2024-02-29T05:00:00.000Z');
    expect(() => getNbaDayUtcRange('2025-02-29')).toThrow(BadRequestError);
  });

  it('throws BadRequestError on malformed date string', () => {
    expect(() => getNbaDayUtcRange('2026/01/15')).toThrow(BadRequestError);
  });

  it('throws BadRequestError on non-existent calendar date', () => {
    expect(() => getNbaDayUtcRange('2026-02-30')).toThrow(BadRequestError);
  });
});
