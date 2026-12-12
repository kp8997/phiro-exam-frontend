type ApiErrorParams = {
  status: number;
  code: string;
  message: string;
  retryAfter?: number;
};

class ApiError extends Error {
  readonly status: number;

  readonly code: string;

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
