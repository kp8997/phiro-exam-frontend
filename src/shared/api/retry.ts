import ApiError from './ApiError';

const MAX_RETRIES = 2;
const BASE_DELAY_MS = 1000;
const TOO_MANY_REQUESTS = 429;

const isClientError = (error: Error) =>
  error instanceof ApiError &&
  error.status < 500 &&
  error.status !== TOO_MANY_REQUESTS;

export const shouldRetry = (failureCount: number, error: Error) =>
  failureCount < MAX_RETRIES && !isClientError(error);

export const getRetryDelay = (failureCount: number, error: Error) => {
  if (error instanceof ApiError && error.retryAfter) {
    return error.retryAfter * 1000;
  }

  return BASE_DELAY_MS * 2 ** failureCount;
};
