import { useEffect, useState } from 'react';

import useIsOnline from '../../../../shared/hooks/useIsOnline';
import type { Frame } from '../../types';
import { sortFromCoarseToFine } from './utils';

const addIndex = (indexes: number[], index: number) => [
  ...new Set([...indexes, index]),
];

const usePreloadFrames = (frames: Frame[]) => {
  const isOnline = useIsOnline();
  const [loadedIndexes, setLoadedIndexes] = useState<number[]>([]);
  const [settledIndexes, setSettledIndexes] = useState<number[]>([]);

  useEffect(() => {
    if (!isOnline) return undefined;

    const listeners = new AbortController();
    const { signal } = listeners;

    const images = sortFromCoarseToFine(frames).map(({ index, url }) => {
      const settle = () =>
        setSettledIndexes(indexes => addIndex(indexes, index));
      const load = () => {
        setLoadedIndexes(indexes => addIndex(indexes, index));
        settle();
      };

      const image = new Image();
      image.addEventListener('load', load, { signal });
      image.addEventListener('error', settle, { signal });
      image.src = url;

      return image;
    });

    return () => {
      listeners.abort();
      images.forEach(image => image.removeAttribute('src'));
    };
  }, [frames, isOnline]);

  return { loadedIndexes, settledCount: settledIndexes.length };
};

export default usePreloadFrames;
