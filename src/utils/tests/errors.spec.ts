import { describe, expect, it } from 'bun:test';
import { AppError, BadRequestError, NotFoundError } from '../errors';

describe('errors', () => {
  it('creates AppError with custom statusCode, code, and name', () => {
    const err = new AppError('Service unavailable', 503, 'SERVICE_UNAVAILABLE');

    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe('AppError');
    expect(err.statusCode).toBe(503);
    expect(err.code).toBe('SERVICE_UNAVAILABLE');
    expect(err.message).toBe('Service unavailable');
  });

  it('creates BadRequestError with status 400 and subclass name', () => {
    const err = new BadRequestError('Invalid date');

    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(AppError);
    expect(err.name).toBe('BadRequestError');
    expect(err.statusCode).toBe(400);
    expect(err.code).toBe('BAD_REQUEST');
    expect(err.message).toBe('Invalid date');
  });

  it('creates NotFoundError with status 404 and subclass name', () => {
    const err = new NotFoundError('Team not found');

    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(AppError);
    expect(err.name).toBe('NotFoundError');
    expect(err.statusCode).toBe(404);
    expect(err.code).toBe('NOT_FOUND');
    expect(err.message).toBe('Team not found');
  });
});
