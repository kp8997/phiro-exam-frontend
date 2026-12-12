import {
  QueryClient,
  QueryClientProvider,
  onlineManager,
  useQuery,
} from '@tanstack/react-query';
import { act, render, screen } from '@testing-library/react';

import ApiError from '../../../api/ApiError';
import ConnectionNotice from '../ConnectionNotice';

const rateLimitError = new ApiError({
  status: 429,
  code: 'rate_limited',
  message: 'Too many requests',
});

type ExampleProps = {
  queryFn: () => Promise<string>;
};

const Example = ({ queryFn }: ExampleProps) => {
  const { data } = useQuery({
    queryKey: ['example'],
    queryFn,
    retry: true,
    retryDelay: 100,
  });

  return <p>{data}</p>;
};

const renderNotice = (queryFn: () => Promise<string>) =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <Example queryFn={queryFn} />
      <ConnectionNotice />
    </QueryClientProvider>
  );

describe('ConnectionNotice', () => {
  afterEach(() => {
    vi.useRealTimers();
    onlineManager.setOnline(true);
  });

  it('is visible only while a request waits for the rate limit', async () => {
    renderNotice(
      vi.fn().mockRejectedValueOnce(rateLimitError).mockResolvedValue('Loaded')
    );

    expect(await screen.findByText(/One moment, please/)).toBeVisible();

    expect(await screen.findByText('Loaded')).toBeVisible();
    expect(screen.queryByText(/One moment, please/)).not.toBeInTheDocument();
  });

  it('is visible when a request takes long', () => {
    vi.useFakeTimers();
    renderNotice(() => new Promise(() => {}));

    act(() => vi.advanceTimersByTime(4000));
    expect(screen.queryByText(/connection is slow/)).not.toBeInTheDocument();

    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByText(/connection is slow/)).toBeVisible();
  });

  it('is visible while the user is offline', async () => {
    renderNotice(() => Promise.resolve('Loaded'));
    await screen.findByText('Loaded');

    act(() => onlineManager.setOnline(false));
    expect(screen.getByText(/You’re offline/)).toBeVisible();

    act(() => onlineManager.setOnline(true));
    expect(screen.queryByText(/You’re offline/)).not.toBeInTheDocument();
  });
});
