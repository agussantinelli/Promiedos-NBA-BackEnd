import { Elysia } from 'elysia';
import { EspnNbaDataProvider } from '../../providers/espn-nba-provider';
import { standingRepository } from '../../repositories/standing-repository';
import {
  getPlayoffBracket,
  getStandings,
} from '../../services/standing-service';
import { loadEnv } from '../../utils/env';

function createStandingsProvider() {
  const env = loadEnv();
  if (!env.nbaStandingsUrl) {
    return undefined;
  }
  return new EspnNbaDataProvider({
    scoreboardUrl: env.nbaScoreboardUrl,
    standingsUrl: env.nbaStandingsUrl,
  });
}

export const standingsRoutes = new Elysia({ prefix: '/api/standings' })
  .get('/', async () =>
    getStandings(standingRepository, createStandingsProvider()),
  )
  .get('/playoffs', async () =>
    getPlayoffBracket(standingRepository, createStandingsProvider()),
  );
