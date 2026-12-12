import { QueryClient } from '@tanstack/react-query';

import { getRetryDelay, shouldRetryMutation, shouldRetryQuery } from './retry';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetryQuery,
      retryDelay: getRetryDelay,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: shouldRetryMutation,
      retryDelay: getRetryDelay,
    },
  },
});

export default queryClient;
