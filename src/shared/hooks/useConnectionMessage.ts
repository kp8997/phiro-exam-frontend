import { useIsFetching } from '@tanstack/react-query';

import useDebounce from './useDebounce';
import useIsOnline from './useIsOnline';
import useIsRateLimited from './useIsRateLimited';

const SLOW_CONNECTION_MS = 5000;

const useConnectionMessage = () => {
  const isOnline = useIsOnline();
  const isRateLimited = useIsRateLimited();
  const isFetching = useIsFetching() > 0;
  const hasFetchedForLong = useDebounce(isFetching, SLOW_CONNECTION_MS);

  if (!isOnline) return 'You’re offline. We’ll continue when you’re back.';
  if (isRateLimited) return 'One moment, please. We’ll continue automatically.';
  if (isFetching && hasFetchedForLong) {
    return 'Your connection is slow. We’re still loading.';
  }

  return null;
};

export default useConnectionMessage;
