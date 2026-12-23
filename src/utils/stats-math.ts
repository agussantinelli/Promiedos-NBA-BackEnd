export function roundStat(value: number, decimals = 1): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function computePerGameAverage(
  total: number,
  gamesPlayed: number,
  decimals = 1,
): number {
  if (
    !Number.isFinite(gamesPlayed) ||
    gamesPlayed <= 0 ||
    !Number.isFinite(total)
  ) {
    return 0;
  }
  return roundStat(total / gamesPlayed, decimals);
}

export function computeStocks(steals: number, blocks: number): number {
  const safeSteals = Number.isFinite(steals) ? steals : 0;
  const safeBlocks = Number.isFinite(blocks) ? blocks : 0;
  return safeSteals + safeBlocks;
}

export function computePercentage(
  made: number,
  attempted: number,
  decimals = 1,
): number {
  if (!Number.isFinite(attempted) || attempted <= 0 || !Number.isFinite(made)) {
    return 0;
  }
  return roundStat((made / attempted) * 100, decimals);
}

export function parseMinutesString(
  raw: string | number | null | undefined,
): number {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? raw : 0;
  }
  if (!raw) {
    return 0;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return 0;
  }
  if (trimmed.includes(':')) {
    const [mins, secs] = trimmed.split(':').map(Number);
    if (!Number.isFinite(mins)) {
      return 0;
    }
    const safeSecs = Number.isFinite(secs) ? secs : 0;
    return roundStat(mins + safeSecs / 60, 1);
  }
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function parseMadeAttempted(raw: string | null | undefined): {
  made: number;
  attempted: number;
} {
  if (!raw) {
    return { made: 0, attempted: 0 };
  }
  const [madeRaw, attemptedRaw] = raw.split('-').map(Number);
  return {
    made: Number.isFinite(madeRaw) ? madeRaw : 0,
    attempted: Number.isFinite(attemptedRaw) ? attemptedRaw : 0,
  };
}
