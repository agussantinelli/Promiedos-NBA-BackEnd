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

  it('throws BadRequestError on malformed date string', () => {
    expect(() => getNbaDayUtcRange('2026/01/15')).toThrow(BadRequestError);
  });

  it('throws BadRequestError on non-existent calendar date', () => {
    expect(() => getNbaDayUtcRange('2026-02-30')).toThrow(BadRequestError);
  });
});
