import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';

import ApiError from '../../../api/ApiError';
import RateLimitNotice from '../RateLimitNotice';

const NOTICE = /We’ll continue automatically/;

const rateLimitError = new ApiError({
  status: 429,
  code: 'rate_limited',
  message: 'Too many requests',
});

const Example = ({ queryFn }: { queryFn: () => Promise<string> }) => {
  const { data } = useQuery({
    queryKey: ['example'],
    queryFn,
    retry: true,
    retryDelay: 100,
  });

  return <p>{data}</p>;
};

describe('RateLimitNotice', () => {
  it('is visible only while a request waits for the rate limit', async () => {
    const queryFn = vi
      .fn()
      .mockRejectedValueOnce(rateLimitError)
      .mockResolvedValue('Loaded');

    render(
      <QueryClientProvider client={new QueryClient()}>
        <Example queryFn={queryFn} />
        <RateLimitNotice />
      </QueryClientProvider>
    );

    expect(screen.getByText(NOTICE)).not.toBeVisible();
    await waitFor(() => expect(screen.getByText(NOTICE)).toBeVisible());

    expect(await screen.findByText('Loaded')).toBeVisible();
    expect(screen.getByText(NOTICE)).not.toBeVisible();
  });
});
