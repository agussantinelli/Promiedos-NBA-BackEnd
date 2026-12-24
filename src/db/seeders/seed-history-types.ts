import type { Transaction } from 'kysely';
import type { Database } from '../schema';

export type SeedTrx = Transaction<Database>;

export interface HistorySeedContext {
  teamIdByAbbr: Map<string, number>;
  playerIdByName: Map<string, number>;
  playerIdByBioKey: Map<string, number>;
  playerIdByKey: Map<string, number>;
  resolvePlayerId: (
    playerKey: string | null,
    fullName: string | null,
  ) => number | null;
  resolveRosterPlayerId: (rawName: string) => number | undefined;
}

export const PLAYER_NAME_ALIASES: Record<string, string> = {
  'ron artest': 'metta world peace',
  'lew alcindor': 'kareem abdul-jabbar',
  'frank saul': 'pep saul',
  'metta world peace': 'ron artest',
  'anfernee hardaway': 'penny hardaway',
  'vj edgecombe': 'v j edgecombe',
  'alex sarr': 'alexandre sarr',
  'jimmy butler iii': 'jimmy butler',
  'jimmy butler': 'jimmy butler iii',
};

export function normalizeName(fullName: string): string {
  return fullName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function normalizeBioKey(fullName: string): string {
  return fullName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
