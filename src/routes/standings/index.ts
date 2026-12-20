import { Elysia } from 'elysia';
import { getStandings } from '../../services/standing-service';

export const standingsRoutes = new Elysia({ prefix: '/api/standings' }).get('/', async () =>
  getStandings(),
);
