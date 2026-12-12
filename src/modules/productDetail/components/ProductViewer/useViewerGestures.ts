import { useRef, useState } from 'react';
import { useGesture } from '@use-gesture/react';

import { CENTER, MAX_SCALE, MIN_SCALE } from './constants';
import { clamp, getRotatedIndex, keepInsideViewer } from './utils';

const useViewerGestures = (frameCount: number) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [scale, setScale] = useState(MIN_SCALE);
  const [position, setPosition] = useState(CENTER);

  const isZoomed = scale > MIN_SCALE;

  const zoomTo = (newScale: number) => {
    const allowedScale = clamp(newScale, MIN_SCALE, MAX_SCALE);

    setScale(allowedScale);
    setPosition(keepInsideViewer(position, allowedScale));
  };

  const moveBy = (deltaX: number, deltaY: number) => {
    const viewerSize = viewerRef.current!.clientWidth;

    setPosition(
      keepInsideViewer(
        {
          x: position.x + deltaX / viewerSize,
          y: position.y + deltaY / viewerSize,
        },
        scale
      )
    );
  };

  useGesture(
    {
      onDrag: ({
        delta: [deltaX, deltaY],
        movement: [dragDistance],
        memo: startIndex = frameIndex,
        pinching,
        cancel,
      }) => {
        if (pinching) {
          cancel();
        } else if (isZoomed) {
          moveBy(deltaX, deltaY);
        } else {
          setFrameIndex(getRotatedIndex(startIndex, dragDistance, frameCount));
        }

        return startIndex;
      },
      onPinch: ({ offset: [newScale] }) => zoomTo(newScale),
    },
    {
      target: viewerRef,
      enabled: frameCount > 0,
      eventOptions: { passive: false },
      pinch: {
        from: () => [scale, 0],
        scaleBounds: { min: MIN_SCALE, max: MAX_SCALE },
      },
    }
  );

  return {
    viewerRef,
    frameIndex,
    setFrameIndex,
    scale,
    zoomTo,
    position,
    isZoomed,
  };
};

export default useViewerGestures;
