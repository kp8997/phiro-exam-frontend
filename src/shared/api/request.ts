import ApiError from './ApiError';

type ErrorResponse = {
  error?: { code: string; message: string };
};

const toApiError = async (response: Response) => {
  // A proxy can answer with a non-JSON body when the backend is down.
  const body: ErrorResponse = await response.json().catch(() => ({}));

  return new ApiError({
    status: response.status,
    code: body.error?.code ?? 'unknown_error',
    message: body.error?.message ?? 'Something went wrong. Please try again.',
    retryAfter: Number(response.headers.get('Retry-After')) || undefined,
  });
};

const request = async <T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> => {
  const response = await fetch(endpoint, options);

  if (!response.ok) {
    throw await toApiError(response);
  }

  return response.json();
};

export default request;
