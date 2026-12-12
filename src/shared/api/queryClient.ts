import { QueryClient } from '@tanstack/react-query';

import { getRetryDelay, shouldRetry } from './retry';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      retryDelay: getRetryDelay,
      refetchOnWindowFocus: false,
    },
  },
});

export default queryClient;
