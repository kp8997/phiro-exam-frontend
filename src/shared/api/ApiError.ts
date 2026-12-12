type ApiErrorParams = {
  status: number;
  code: string;
  message: string;
  retryAfter?: number;
};

class ApiError extends Error {
  readonly status: number;

  readonly code: string;

  /** Seconds to wait before the next request, sent with a 429. */
  readonly retryAfter?: number;

  constructor({ status, code, message, retryAfter }: ApiErrorParams) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

export default ApiError;
