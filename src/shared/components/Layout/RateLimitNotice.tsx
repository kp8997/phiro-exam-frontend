import { Hourglass } from 'lucide-react';

import useIsRateLimited from '../../hooks/useIsRateLimited';

const RateLimitNotice = () => {
  const isRateLimited = useIsRateLimited();

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-24 z-20 flex justify-center md:bottom-6"
    >
      <p
        hidden={!isRateLimited}
        className="appear flex items-center gap-3 rounded-full bg-text px-5 py-3 text-sm text-surface shadow-lg"
      >
        <Hourglass
          aria-hidden="true"
          className="size-4 shrink-0 animate-breathe"
        />
        One moment, please. We’ll continue automatically.
      </p>
    </div>
  );
};

export default RateLimitNotice;
