import ApiError from './ApiError';

const MAX_RETRIES = 2;
const BASE_DELAY_MS = 1000;
const TOO_MANY_REQUESTS = 429;

const isClientError = (error: Error) =>
  error instanceof ApiError && error.status < 500;

export const isRateLimited = (error: Error | null) =>
  error instanceof ApiError && error.status === TOO_MANY_REQUESTS;

export const shouldRetryQuery = (failureCount: number, error: Error) =>
  isRateLimited(error) || (failureCount < MAX_RETRIES && !isClientError(error));

export const shouldRetryMutation = (_failureCount: number, error: Error) =>
  isRateLimited(error);

export const getRetryDelay = (failureCount: number, error: Error) => {
  if (error instanceof ApiError && error.retryAfter) {
    return error.retryAfter * 1000;
  }

  return BASE_DELAY_MS * 2 ** failureCount;
};
