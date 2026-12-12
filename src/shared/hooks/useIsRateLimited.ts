import { useIsFetching, useIsMutating } from '@tanstack/react-query';

import { isRateLimited } from '../api/retry';

const useIsRateLimited = () => {
  const limitedQueryCount = useIsFetching({
    predicate: ({ state }) => isRateLimited(state.fetchFailureReason),
  });
  const limitedMutationCount = useIsMutating({
    predicate: ({ state }) => isRateLimited(state.failureReason),
  });

  return limitedQueryCount + limitedMutationCount > 0;
};

export default useIsRateLimited;
