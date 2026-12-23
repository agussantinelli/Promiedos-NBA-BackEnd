import { BadRequestError } from './errors';

const NBA_TIMEZONE = 'America/Argentina/Buenos_Aires';
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const lookup = new Map(parts.map((part) => [part.type, part.value]));
  const year = Number(lookup.get('year'));
  const month = Number(lookup.get('month'));
  const day = Number(lookup.get('day'));
  const rawHour = Number(lookup.get('hour'));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(lookup.get('minute'));
  const second = Number(lookup.get('second'));

  const asUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  return asUtc - date.getTime();
}

function zonedMidnightToUtc(
  year: number,
  month: number,
  day: number,
  timeZone: string,
): Date {
  const guess = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
  const firstOffset = getTimeZoneOffsetMs(guess, timeZone);
  const adjusted = new Date(guess.getTime() - firstOffset);
  const secondOffset = getTimeZoneOffsetMs(adjusted, timeZone);
  if (secondOffset !== firstOffset) {
    return new Date(guess.getTime() - secondOffset);
  }
  return adjusted;
}

export function getNbaTodayDateString(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: NBA_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(now);
}

export function getNbaDayUtcRange(dateStr: string): { start: Date; end: Date } {
  const match = DATE_PATTERN.exec(dateStr);
  if (!match) {
    throw new BadRequestError(
      `Invalid date format: ${dateStr}. Expected YYYY-MM-DD`,
    );
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() + 1 !== month ||
    check.getUTCDate() !== day
  ) {
    throw new BadRequestError(`Invalid calendar date: ${dateStr}`);
  }

  const start = zonedMidnightToUtc(year, month, day, NBA_TIMEZONE);
  const nextUtc = new Date(Date.UTC(year, month - 1, day + 1));
  const end = zonedMidnightToUtc(
    nextUtc.getUTCFullYear(),
    nextUtc.getUTCMonth() + 1,
    nextUtc.getUTCDate(),
    NBA_TIMEZONE,
  );

  return { start, end };
}
