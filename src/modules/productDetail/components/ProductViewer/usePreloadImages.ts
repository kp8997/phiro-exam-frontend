import { useEffect, useState } from 'react';

import type { Frame } from '../../types';

const usePreloadImages = (frames: Frame[]) => {
  const [settledCount, setSettledCount] = useState(0);

  useEffect(() => {
    const listeners = new AbortController();
    const increaseSettledCount = () => setSettledCount(count => count + 1);

    const images = frames.map(({ url }) => {
      const image = new Image();
      ['load', 'error'].forEach(event =>
        image.addEventListener(event, increaseSettledCount, {
          signal: listeners.signal,
        })
      );
      image.src = url;

      return image;
    });

    return () => {
      listeners.abort();
      images.forEach(image => image.removeAttribute('src'));
    };
  }, [frames]);

  return settledCount;
};

export default usePreloadImages;
