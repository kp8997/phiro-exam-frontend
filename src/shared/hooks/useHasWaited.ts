import { useEffect, useState } from 'react';

const useHasWaited = (delayMs: number) => {
  const [hasWaited, setHasWaited] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasWaited(true), delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);

  return hasWaited;
};

export default useHasWaited;
