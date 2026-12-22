import { describe, expect, it } from 'bun:test';
import {
  computePercentage,
  computePerGameAverage,
  computeStocks,
  parseMadeAttempted,
  parseMinutesString,
  roundStat,
} from '../stats-math';

describe('stats-math', () => {
  it('computes per-game averages and guards against zero gamesPlayed', () => {
    expect(computePerGameAverage(274, 10)).toBe(27.4);
    expect(computePerGameAverage(100, 0)).toBe(0);
    expect(computePerGameAverage(100, -2)).toBe(0);
  });

  it('computes Stocks as steals + blocks', () => {
    expect(computeStocks(2, 3)).toBe(5);
    expect(computeStocks(1.4, 2.1)).toBe(3.5);
  });

  it('computes shooting percentages and handles 0 attempts', () => {
    expect(computePercentage(485, 1000)).toBe(48.5);
    expect(computePercentage(0, 0)).toBe(0);
  });

  it('parses minutes formats and made-attempted strings cleanly', () => {
    expect(parseMinutesString('34')).toBe(34);
    expect(parseMinutesString('32:30')).toBe(32.5);
    expect(parseMinutesString('--')).toBe(0);
    expect(parseMadeAttempted('5-10')).toEqual({ made: 5, attempted: 10 });
    expect(parseMadeAttempted('')).toEqual({ made: 0, attempted: 0 });
    expect(roundStat(NaN)).toBe(0);
  });
});
