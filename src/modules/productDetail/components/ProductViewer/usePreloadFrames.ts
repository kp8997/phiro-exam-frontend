import { useEffect, useState } from 'react';

import useIsOnline from '../../../../shared/hooks/useIsOnline';
import type { Frame } from '../../types';
import { sortFromCoarseToFine } from './utils';

const SIDE_COUNT = 4;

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
    const images: HTMLImageElement[] = [];

    const preload = ({ index, url }: Frame) =>
      new Promise<void>(resolve => {
        const settle = () => {
          setSettledIndexes(indexes => addIndex(indexes, index));
          resolve();
        };
        const load = () => {
          setLoadedIndexes(indexes => addIndex(indexes, index));
          settle();
        };

        const image = new Image();
        image.addEventListener('load', load, { signal });
        image.addEventListener('error', settle, { signal });
        image.src = url;
        images.push(image);
      });

    const preloadSidesFirst = async () => {
      const sortedFrames = sortFromCoarseToFine(frames);

      for (const side of sortedFrames.slice(0, SIDE_COUNT)) {
        await preload(side);
      }
      sortedFrames.slice(SIDE_COUNT).forEach(preload);
    };

    preloadSidesFirst();

    return () => {
      listeners.abort();
      images.forEach(image => image.removeAttribute('src'));
    };
  }, [frames, isOnline]);

  return { loadedIndexes, settledCount: settledIndexes.length };
};

export default usePreloadFrames;
