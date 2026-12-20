import { describe, expect, it } from 'bun:test';
import { AppError, BadRequestError, NotFoundError } from '../errors';

describe('errors', () => {
  it('creates BadRequestError with status 400', () => {
    const err = new BadRequestError('Invalid date');

    expect(err).toBeInstanceOf(AppError);
    expect(err.statusCode).toBe(400);
    expect(err.code).toBe('BAD_REQUEST');
    expect(err.message).toBe('Invalid date');
  });

  it('creates NotFoundError with status 404', () => {
    const err = new NotFoundError('Team not found');

    expect(err).toBeInstanceOf(AppError);
    expect(err.statusCode).toBe(404);
    expect(err.code).toBe('NOT_FOUND');
    expect(err.message).toBe('Team not found');
  });
});
