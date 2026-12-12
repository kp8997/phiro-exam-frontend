import ApiError from '../ApiError';
import { getRetryDelay, shouldRetry } from '../retry';

const createError = (status: number, retryAfter?: number) =>
  new ApiError({ status, code: 'code', message: 'message', retryAfter });

describe('shouldRetry', () => {
  it.each([
    { name: 'network error', error: new TypeError(), expected: true },
    { name: '500', error: createError(500), expected: true },
    { name: '429', error: createError(429), expected: true },
    { name: '404', error: createError(404), expected: false },
  ])('returns $expected for $name', ({ error, expected }) => {
    expect(shouldRetry(0, error)).toBe(expected);
  });

  it('stops after the maximum number of retries', () => {
    expect(shouldRetry(2, createError(500))).toBe(false);
  });
});

describe('getRetryDelay', () => {
  it('uses the delay from the API', () => {
    expect(getRetryDelay(0, createError(429, 12))).toBe(12000);
  });

  it('backs off when the API gives no delay', () => {
    expect(getRetryDelay(0, createError(500))).toBe(1000);
    expect(getRetryDelay(1, createError(500))).toBe(2000);
  });
});
