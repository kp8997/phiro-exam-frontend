import { Hourglass } from 'lucide-react';

import useConnectionMessage from '../../hooks/useConnectionMessage';

const ConnectionNotice = () => {
  const message = useConnectionMessage();

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-24 z-20 flex justify-center md:bottom-6"
    >
      {message && (
        <p className="appear flex items-center gap-3 rounded-full bg-text px-5 py-3 text-sm text-surface shadow-lg">
          <Hourglass
            aria-hidden="true"
            className="size-4 shrink-0 animate-breathe"
          />
          {message}
        </p>
      )}
    </div>
  );
};

export default ConnectionNotice;
