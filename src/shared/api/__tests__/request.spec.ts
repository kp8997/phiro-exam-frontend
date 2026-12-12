import fetchMock from '@fetch-mock/vitest';

import request from '../request';

describe('request', () => {
  beforeEach(() => {
    fetchMock.mockGlobal();
  });

  afterEach(() => {
    fetchMock.mockRestore();
  });

  it('returns the response body', async () => {
    fetchMock.get('/api/assets', { total: 1 });

    await expect(request('/api/assets')).resolves.toEqual({ total: 1 });
  });

  it('throws the API error with the retry delay', async () => {
    fetchMock.get('/api/assets', {
      status: 429,
      headers: { 'Retry-After': '12' },
      body: { error: { code: 'rate_limited', message: 'Too many requests' } },
    });

    await expect(request('/api/assets')).rejects.toMatchObject({
      status: 429,
      code: 'rate_limited',
      message: 'Too many requests',
      retryAfter: 12,
    });
  });

  it('throws a generic error when the body is not JSON', async () => {
    fetchMock.get('/api/assets', { status: 502, body: 'Bad gateway' });

    await expect(request('/api/assets')).rejects.toMatchObject({
      status: 502,
      code: 'unknown_error',
    });
  });
});
