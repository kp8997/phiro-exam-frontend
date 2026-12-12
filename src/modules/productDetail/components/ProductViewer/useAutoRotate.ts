import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

const FRAME_DURATION_MS = 120;

type UseAutoRotateParams = {
  frameCount: number;
  setFrameIndex: Dispatch<SetStateAction<number>>;
};

const useAutoRotate = ({ frameCount, setFrameIndex }: UseAutoRotateParams) => {
  const [isAutoRotating, setIsAutoRotating] = useState(false);

  useEffect(() => {
    if (!isAutoRotating) return undefined;

    const timer = setInterval(
      () => setFrameIndex(index => (index + 1) % frameCount),
      FRAME_DURATION_MS
    );

    return () => clearInterval(timer);
  }, [isAutoRotating, frameCount, setFrameIndex]);

  return {
    isAutoRotating,
    toggleAutoRotate: () => setIsAutoRotating(!isAutoRotating),
    stopAutoRotate: () => setIsAutoRotating(false),
  };
};

export default useAutoRotate;
