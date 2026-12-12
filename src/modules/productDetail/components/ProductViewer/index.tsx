import { useState } from 'react';
import { Armchair, Minus, Pause, Play, Plus, Rotate3d } from 'lucide-react';

import FadeImage from '../../../../shared/components/FadeImage';
import IconButton from '../../../../shared/components/IconButton';
import type { Frame } from '../../types';
import { MAX_SCALE, MIN_SCALE, NO_FRAMES } from './constants';
import ProgressRing from './ProgressRing';
import usePreloadFrames from './usePreloadFrames';
import useViewerGestures from './useViewerGestures';
import { getNearestIndex, getZoomText } from './utils';
import ViewerMessage from './ViewerMessage';

const DEFAULT_FRAME_COUNT = 36;
const ZOOM_STEP = 1;

type ProductViewerProps = {
  frames?: Frame[];
};

const ProductViewer = ({ frames = NO_FRAMES }: ProductViewerProps) => {
  const [isFirstFrameSettled, setIsFirstFrameSettled] = useState(false);
  const { loadedIndexes, settledCount } = usePreloadFrames(
    isFirstFrameSettled ? frames : NO_FRAMES
  );
  const {
    viewerRef,
    frameIndex,
    rotateTo,
    hasRotated,
    isAutoRotating,
    toggleAutoRotate,
    scale,
    zoomTo,
    position,
    isZoomed,
  } = useViewerGestures(frames.length);

  const frame = frames.at(
    getNearestIndex(frameIndex, loadedIndexes, frames.length)
  );
  const frameCount = frames.length || DEFAULT_FRAME_COUNT;
  const angle = frames.at(frameIndex)?.angle ?? 0;
  const isLoading = settledCount < frameCount;
  const isHintVisible =
    !isLoading && !hasRotated && !isAutoRotating && !isZoomed;
  const settleFirstFrame = () => setIsFirstFrameSettled(true);

  return (
    <section aria-label="360° view">
      <div className="relative">
        <div
          ref={viewerRef}
          data-testid="product-viewer"
          className={`relative aspect-square cursor-grab overflow-hidden rounded-md border border-border bg-surface select-none active:cursor-grabbing ${isZoomed ? 'touch-none' : 'touch-pan-y'}`}
        >
          <div
            hidden={isFirstFrameSettled}
            className="appear absolute inset-0 flex items-center justify-center text-sand"
          >
            <Armchair
              aria-hidden="true"
              className="size-1/4 animate-breathe"
              strokeWidth={0.5}
            />
          </div>
          {frame && (
            <FadeImage
              src={frame.url}
              alt={`Product at ${frame.angle}°`}
              width={frame.width}
              height={frame.height}
              decoding="sync"
              fetchPriority="high"
              draggable={false}
              onLoad={settleFirstFrame}
              onError={settleFirstFrame}
              className="pointer-events-none size-full"
              style={{
                transform: `translate(${position.x * 100}%, ${position.y * 100}%) scale(${scale})`,
              }}
            />
          )}
          <ViewerMessage isVisible={isLoading}>
            <ProgressRing value={settledCount} max={frameCount} />
            Preparing the 360° view
          </ViewerMessage>
          <ViewerMessage isVisible={isHintVisible}>
            <Rotate3d aria-hidden="true" className="size-5 text-accent" />
            Drag to see every side
          </ViewerMessage>
        </div>
        <div className="absolute top-3 right-3">
          <IconButton
            label={isAutoRotating ? 'Stop rotating' : 'Rotate automatically'}
            icon={isAutoRotating ? Pause : Play}
            disabled={isLoading}
            onClick={toggleAutoRotate}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex w-14 items-center gap-1.5 text-sm text-text-subdued tabular-nums"
        >
          <Rotate3d className="size-4 shrink-0" />
          {angle}°
        </span>
        <input
          type="range"
          aria-label="Rotate product"
          aria-valuetext={`${angle}°`}
          min={0}
          max={frameCount - 1}
          value={frameIndex}
          disabled={!frame}
          onChange={event => rotateTo(Number(event.target.value))}
          className="slider min-w-0 flex-1"
        />
        <div className="flex items-center gap-1">
          <IconButton
            label="Zoom out"
            icon={Minus}
            disabled={!frame || scale === MIN_SCALE}
            onClick={() => zoomTo(scale - ZOOM_STEP)}
          />
          <span className="w-9 text-center text-sm text-text-subdued tabular-nums">
            {getZoomText(scale)}
          </span>
          <IconButton
            label="Zoom in"
            icon={Plus}
            disabled={!frame || scale === MAX_SCALE}
            onClick={() => zoomTo(scale + ZOOM_STEP)}
          />
        </div>
      </div>
      <p className="mt-1 text-sm text-text-subdued">
        {isZoomed
          ? 'Drag to move the image. Use the slider to rotate.'
          : 'Drag to rotate. Pinch or use the buttons to zoom.'}
      </p>
    </section>
  );
};

export default ProductViewer;
