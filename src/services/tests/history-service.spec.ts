import { describe, expect, it, mock } from 'bun:test';
import type { HistoryRepository } from '../../repositories/history-repository';
import type { PlayerRepository } from '../../repositories/player-repository';
import type { TeamRepository } from '../../repositories/team-repository';
import {
  getAllDefensiveSelections,
  getAllNbaSelections,
  getAllStarSelections,
  getChampions,
  getFactOfTheDay,
  getHallOfFame,
  getIconicSquads,
  getMvps,
  getPalmares,
  getPlayerHistory,
  getStories,
  getStoryBySlug,
  getTeamHallOfFame,
  getTeamHistory,
  getTeamLegends,
} from '../history-service';

function createMockHistoryRepo(): HistoryRepository {
  return {
    findAwardsByTypes: mock(async (types) => [
      {
        id: 1,
        playerId: 10,
        firstName: 'Shai',
        lastName: 'Gilgeous-Alexander',
        photoUrl: null,
        team: {
          id: 21,
          name: 'Thunder',
          abbreviation: 'OKC',
          city: 'Oklahoma City',
          logoUrl: null,
        },
        awardType: types[0] ?? 'MVP',
        league: 'NBA' as const,
        awardYear: 2026,
        inductionYear: null,
        notes: null,
      },
    ]),
    findChampionships: mock(async (league) => [
      {
        id: 1,
        league: (league === 'aba' ? 'ABA' : 'NBA') as 'NBA' | 'ABA',
        year: league === 'aba' ? 1976 : 2026,
        franchiseId: 20,
        teamNameAtTime: league === 'aba' ? 'New York Nets' : 'New York Knicks',
        franchiseAbbreviation: league === 'aba' ? 'BKN' : 'NYK',
        franchiseLogoUrl: null,
        runnerUpFranchiseId: null,
        runnerUpName: 'San Antonio Spurs',
        seriesScore: '4-1',
        coachName: 'Mike Brown',
        finalsMvp: null,
        sixthManName: null,
        sixthManPlayerId: null,
        sixthManNotes: null,
        finalsMvpStats: null,
        lineup: [],
      },
    ]),
    findAwardsByPlayerId: mock(async () => []),
    findPlayerEraStatus: mock(async () => ({
      isActive: false,
      era: 'NBA' as const,
    })),
    findHistoricalRecordsByPlayerId: mock(async () => []),
    findRetiredJerseysByPlayerId: mock(async () => []),
    findPlayerChampionshipAppearances: mock(async () => []),
    findTeamRelocations: mock(async () => []),
    findTeamHistoricalLogos: mock(async () => []),
    findTeamRetiredJerseys: mock(async () => []),
    findTeamRivalries: mock(async () => []),
    findChampionshipsByFranchise: mock(async () => []),
    findTeamHistoryProfile: mock(async (teamId) => ({
      teamId,
      foundedYear: 1946,
      originLeague: 'BAA' as const,
      previousNames: ['New York Knickerbockers'],
      primaryColor: '#006BB6',
      secondaryColor: '#F58426',
      accentColor: '#BEC0C2',
      rivals: ['BOS', 'MIA'],
      motto: 'New York Forever',
      historySummary: 'Resumen histórico',
      idiosyncrasy: 'Idiosincrasia',
    })),
    findTeamHallOfFame: mock(async () => [
      {
        id: 1,
        playerId: 99,
        firstName: 'Bill',
        lastName: 'Russell',
        photoUrl: null,
        inductionYear: 1975,
        roleSummary: '11x Campeón NBA',
        era: 'NBA' as const,
      },
    ]),
    findDailyFact: mock(async (month, day) => ({
      id: 1,
      month,
      day,
      year: 2018,
      league: 'NBA' as const,
      title: 'Dato de prueba',
      description: 'Descripción de prueba',
      relatedTeamId: null,
      relatedPlayerId: null,
    })),
    findStories: mock(async () => [
      {
        id: 1,
        slug: 'fusion-nba-aba-1976-y-hermanos-silna',
        title: 'La Fusión NBA-ABA (1976)',
        category: 'FUSION_ABA',
        era: '1970s',
        league: 'BOTH' as const,
        year: 1976,
        summary: 'Resumen de prueba',
        bodyMarkdown: 'Cuerpo de prueba',
        relatedTeamIds: [20],
        relatedTeams: [],
        relatedPlayerIds: [],
        relatedPlayers: [],
        featured: true,
      },
    ]),
    findStoryBySlug: mock(async (slug) =>
      slug === 'fusion-nba-aba-1976-y-hermanos-silna'
        ? {
            id: 1,
            slug,
            title: 'La Fusión NBA-ABA (1976)',
            category: 'FUSION_ABA',
            era: '1970s',
            league: 'BOTH' as const,
            year: 1976,
            summary: 'Resumen de prueba',
            bodyMarkdown: 'Cuerpo de prueba',
            relatedTeamIds: [20],
            relatedTeams: [],
            relatedPlayerIds: [],
            relatedPlayers: [],
            featured: true,
          }
        : null,
    ),
    findIconicSquads: mock(async () => [
      {
        id: 1,
        slug: 'chicago-bulls-1996',
        team: {
          id: 5,
          name: 'Bulls',
          abbreviation: 'CHI',
          city: 'Chicago',
          logoUrl: null,
        },
        league: 'NBA' as const,
        seasonLabel: '1995-96',
        year: 1996,
        era: '1990s',
        nickname: '72-10 Dinastía',
        teamNameAtTime: 'Chicago Bulls',
        regularSeasonRecord: '72-10',
        playoffResult: 'Campeón NBA (4-2 vs SEA)',
        wonChampionship: true,
        coachName: 'Phil Jackson',
        startingLineup: [],
        sixthMan: 'Toni Kukoc',
        legacySummary: 'Mejor récord de su era.',
        signatureMoment: '72 victorias',
        featured: true,
      },
    ]),
    findFranchiseLegendsByTeamId: mock(async () => [
      {
        id: 1,
        rank: 1,
        playerId: 10,
        firstName: 'Michael',
        lastName: 'Jordan',
        photoUrl: null,
        position: 'G',
        jerseyNumber: 23,
        yearsWithTeam: '1984-1993, 1995-1998',
        statsSummary: '31.5 PPG',
        achievements: ['6x Campeón NBA'],
        bioSummary: 'GOAT',
      },
    ]),
  };
}

function createMockTeamRepo(exists = true): TeamRepository {
  return {
    findMany: mock(async () => [
      {
        id: 20,
        name: 'Knicks',
        abbreviation: 'NYK',
        city: 'New York',
        conference: 'East' as const,
        division: 'Atlantic',
        logoUrl: null,
        primaryColor: null,
        secondaryColor: null,
        championships: 2,
      },
    ]),
    findById: mock(async () =>
      exists
        ? {
            id: 20,
            name: 'Knicks',
            abbreviation: 'NYK',
            city: 'New York',
            conference: 'East' as const,
            division: 'Atlantic',
            logoUrl: null,
            primaryColor: null,
            secondaryColor: null,
            championships: 2,
            foundedYear: 1946,
            arena: 'Madison Square Garden',
            arenaImageUrl: null,
            nickname: 'Knickerbockers',
            headCoach: 'Mike Brown',
            arenaCapacity: 19812,
            arenaOpenedYear: 1968,
            arenaAddress: null,
            latitude: null,
            longitude: null,
            isNbaCupWinner: false,
          }
        : undefined,
    ),
    findRecentGames: mock(async () => []),
    findRosterPlayers: mock(async () => []),
    syncRoster: mock(async () => {}),
  };
}

describe('history-service', () => {
  it('queries MVP and FMVP awards in getMvps', async () => {
    const repo = createMockHistoryRepo();
    const res = await getMvps(repo);
    expect(res).toHaveLength(1);
    expect(repo.findAwardsByTypes).toHaveBeenCalledWith(['MVP', 'FMVP']);
  });

  it('queries ALL_STAR and HOF selections', async () => {
    const repo = createMockHistoryRepo();
    await getAllStarSelections(repo);
    expect(repo.findAwardsByTypes).toHaveBeenCalledWith(['ALL_STAR']);
    await getHallOfFame(repo);
    expect(repo.findAwardsByTypes).toHaveBeenCalledWith(['HOF']);
  });

  it('queries ALL_NBA_1, ALL_NBA_2 and ALL_NBA_3 selections in getAllNbaSelections', async () => {
    const repo = createMockHistoryRepo();
    await getAllNbaSelections(repo);

    expect(repo.findAwardsByTypes).toHaveBeenCalledWith([
      'ALL_NBA_1',
      'ALL_NBA_2',
      'ALL_NBA_3',
    ]);
  });

  it('aggregates palmares by franchise continuity', async () => {
    const repo = createMockHistoryRepo();
    const teamRepo = createMockTeamRepo();
    const palmares = await getPalmares('all', repo, teamRepo);
    expect(palmares).toHaveLength(1);
    expect(palmares[0]?.totalTitles).toBe(1);
    expect(palmares[0]?.nbaTitles).toBe(1);
    expect(palmares[0]?.abaTitles).toBe(0);
  });

  it('passes league filter to getChampions', async () => {
    const repo = createMockHistoryRepo();
    const champs = await getChampions('aba', repo);
    expect(champs[0]?.league).toBe('ABA');
  });

  it('throws NotFoundError when team does not exist in getTeamHallOfFame', async () => {
    const repo = createMockHistoryRepo();
    const teamRepo = createMockTeamRepo(false);
    await expect(getTeamHallOfFame(999, repo, teamRepo)).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('computes month, day and dayOfYear in Argentina timezone at midnight boundary', async () => {
    const repo = createMockHistoryRepo();
    const beforeMidnightArt = new Date('2026-12-23T02:59:00Z');
    await getFactOfTheDay(beforeMidnightArt, repo);
    expect(repo.findDailyFact).toHaveBeenCalledWith(12, 22, 356);

    const afterMidnightArt = new Date('2026-12-23T03:00:00Z');
    await getFactOfTheDay(afterMidnightArt, repo);
    expect(repo.findDailyFact).toHaveBeenCalledWith(12, 23, 357);
  });

  it('queries ALL_DEF_1 and ALL_DEF_2 selections in getAllDefensiveSelections', async () => {
    const repo = createMockHistoryRepo();
    await getAllDefensiveSelections(repo);

    expect(repo.findAwardsByTypes).toHaveBeenCalledWith([
      'ALL_DEF_1',
      'ALL_DEF_2',
    ]);
  });

  it('returns consolidated player history and throws NotFoundError when missing', async () => {
    const repo = createMockHistoryRepo();
    const playersRepo: PlayerRepository = {
      findPaginated: mock(async () => ({ items: [], total: 0 })),
      findById: mock(async (id) =>
        id === 10
          ? {
              id: 10,
              firstName: 'Shai',
              lastName: 'Gilgeous-Alexander',
              position: 'G',
              jerseyNumber: 2,
              photoUrl: null,
              team: null,
            }
          : undefined,
      ),
    };

    const playerHistory = await getPlayerHistory(10, repo, playersRepo);
    expect(playerHistory.playerId).toBe(10);
    expect(playerHistory.era).toBe('NBA');
    expect(repo.findAwardsByPlayerId).toHaveBeenCalledWith(10);
    expect(repo.findPlayerChampionshipAppearances).toHaveBeenCalledWith(10);

    await expect(
      getPlayerHistory(999, repo, playersRepo),
    ).rejects.toMatchObject({ statusCode: 404 });
  });

  it('returns consolidated team history with profile, championships, finals and HOF', async () => {
    const repo = createMockHistoryRepo();
    const teamRepo = createMockTeamRepo();
    const history = await getTeamHistory(20, repo, teamRepo);
    expect(history.profile?.motto).toBe('New York Forever');
    expect(history.hallOfFame).toHaveLength(1);
    expect(repo.findChampionshipsByFranchise).toHaveBeenCalledWith(
      20,
      'champion',
    );
    expect(repo.findChampionshipsByFranchise).toHaveBeenCalledWith(
      20,
      'runner_up',
    );
  });

  it('forwards filters in getStories and throws NotFoundError in getStoryBySlug', async () => {
    const repo = createMockHistoryRepo();
    const stories = await getStories({ category: 'FUSION_ABA' }, repo);
    expect(stories).toHaveLength(1);
    expect(repo.findStories).toHaveBeenCalledWith({ category: 'FUSION_ABA' });

    const story = await getStoryBySlug(
      'fusion-nba-aba-1976-y-hermanos-silna',
      repo,
    );
    expect(story.title).toBe('La Fusión NBA-ABA (1976)');

    await expect(getStoryBySlug('inexistente', repo)).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('returns iconic squads with filters and team top 3 legends', async () => {
    const repo = createMockHistoryRepo();
    const teamRepo = createMockTeamRepo();

    const squads = await getIconicSquads({ era: '1990s' }, repo);
    expect(squads).toHaveLength(1);
    expect(repo.findIconicSquads).toHaveBeenCalledWith({ era: '1990s' });

    const legends = await getTeamLegends(20, repo, teamRepo);
    expect(legends.bestPlayer?.lastName).toBe('Jordan');
    expect(legends.topThree).toHaveLength(1);
  });
});
