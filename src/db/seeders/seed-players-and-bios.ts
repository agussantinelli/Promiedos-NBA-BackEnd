import {
  EXTRA_PLAYER_BIOS,
  HISTORY_PLAYERS,
  LEGENDS_EXTRA_PLAYERS,
  PLAYER_BIOS,
} from '../history';
import {
  normalizeBioKey,
  normalizeName,
  PLAYER_NAME_ALIASES,
  type HistorySeedContext,
  type SeedTrx,
} from './seed-history-types';

const ALL_PLAYER_BIOS = [...PLAYER_BIOS, ...EXTRA_PLAYER_BIOS];

export async function seedPlayersAndBios(
  trx: SeedTrx,
): Promise<HistorySeedContext> {
  const teamRows = await trx
    .selectFrom('teams')
    .select(['id', 'abbreviation'])
    .execute();
  const teamIdByAbbr = new Map(
    teamRows.map((row) => [row.abbreviation.toUpperCase(), row.id]),
  );

  const existingPlayers = await trx
    .selectFrom('players')
    .select(['id', 'firstName', 'lastName', 'isActive'])
    .execute();

  const playerIdByName = new Map<string, number>();
  const playerIdByBioKey = new Map<string, number>();
  for (const row of existingPlayers) {
    const full = `${row.firstName} ${row.lastName}`;
    playerIdByName.set(normalizeName(full), row.id);
    playerIdByBioKey.set(normalizeBioKey(full), row.id);
  }

  const playerIdByKey = new Map<string, number>();

  for (const entry of [...HISTORY_PLAYERS, ...LEGENDS_EXTRA_PLAYERS]) {
    const full = `${entry.firstName} ${entry.lastName}`;
    const normalized = normalizeName(full);
    const existingId = playerIdByName.get(normalized);
    const teamId = entry.teamAbbr
      ? (teamIdByAbbr.get(entry.teamAbbr) ?? null)
      : null;

    if (existingId !== undefined) {
      playerIdByKey.set(entry.key, existingId);
      if (!entry.isActive) {
        await trx
          .updateTable('players')
          .set({ isActive: false, era: entry.era })
          .where('id', '=', existingId)
          .execute();
      }
      continue;
    }

    const inserted = await trx
      .insertInto('players')
      .values({
        firstName: entry.firstName,
        lastName: entry.lastName,
        teamId,
        position: entry.position,
        jerseyNumber: entry.jerseyNumber,
        isActive: entry.isActive,
        era: entry.era,
      })
      .returning('id')
      .executeTakeFirstOrThrow();

    playerIdByName.set(normalized, inserted.id);
    playerIdByBioKey.set(normalizeBioKey(full), inserted.id);
    playerIdByKey.set(entry.key, inserted.id);
  }

  for (const bio of ALL_PLAYER_BIOS) {
    const bioKey = normalizeBioKey(bio.fullName);
    const aliasKey = PLAYER_NAME_ALIASES[bioKey];
    const playerId =
      playerIdByBioKey.get(bioKey) ??
      (aliasKey ? playerIdByBioKey.get(normalizeBioKey(aliasKey)) : undefined);

    if (playerId === undefined) continue;

    await trx
      .updateTable('players')
      .set({
        birthPlace: bio.birthPlace,
        nationality: bio.nationality,
        weight: bio.weight,
        wingspan: bio.wingspan,
        draftYear: bio.draftYear,
        draftRound: bio.draftRound,
        draftPick: bio.draftPick,
        draftTeam: bio.draftTeam,
        college: bio.college,
        experienceYears: bio.experienceYears,
        shoots: bio.shoots,
      })
      .where('id', '=', playerId)
      .execute();
  }

  return {
    teamIdByAbbr,
    playerIdByName,
    playerIdByBioKey,
    playerIdByKey,
    resolvePlayerId(playerKey, fullName) {
      if (playerKey) {
        const byKey = playerIdByKey.get(playerKey);
        if (byKey !== undefined) {
          return byKey;
        }
      }
      if (fullName) {
        const byName = playerIdByName.get(normalizeName(fullName));
        if (byName !== undefined) {
          return byName;
        }
      }
      return null;
    },
    resolveRosterPlayerId(rawName) {
      const normalized = normalizeName(rawName);
      return (
        playerIdByName.get(normalized) ??
        playerIdByName.get(PLAYER_NAME_ALIASES[normalized] ?? '')
      );
    },
  };
}
