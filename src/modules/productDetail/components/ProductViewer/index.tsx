import { useState } from 'react';
import { Armchair, Minus, Pause, Play, Plus, Rotate3d } from 'lucide-react';

import FadeImage from '../../../../shared/components/FadeImage';
import IconButton from '../../../../shared/components/IconButton';
import useHasWaited from '../../../../shared/hooks/useHasWaited';
import useIsOnline from '../../../../shared/hooks/useIsOnline';
import type { Frame } from '../../types';
import { MAX_SCALE, MIN_SCALE, NO_FRAMES } from './constants';
import ProgressRing from './ProgressRing';
import usePreloadFrames from './usePreloadFrames';
import useViewerGestures from './useViewerGestures';
import { getInstruction, getNearestIndex, getZoomText } from './utils';
import ViewerMessage from './ViewerMessage';

const DEFAULT_FRAME_COUNT = 36;
const ZOOM_STEP = 1;
const SLOW_LOADING_MS = 10_000;
const KEYBOARD_MOVE_PROPS = {
  role: 'application',
  tabIndex: 0,
  'aria-label': 'Zoomed image. Use the arrow keys to move it.',
};

type ProductViewerProps = {
  frames?: Frame[];
};

const ProductViewer = ({ frames = NO_FRAMES }: ProductViewerProps) => {
  const isOnline = useIsOnline();
  const hasWaited = useHasWaited(SLOW_LOADING_MS);
  const [isFirstFrameSettled, setIsFirstFrameSettled] = useState(false);
  const { loadedIndexes, settledCount } = usePreloadFrames(
    isFirstFrameSettled ? frames : NO_FRAMES
  );
  const canRotate = loadedIndexes.length > 1;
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
  } = useViewerGestures({ frameCount: frames.length, canRotate });

  const frame = frames.at(
    getNearestIndex(frameIndex, loadedIndexes, frames.length)
  );
  const frameCount = frames.length || DEFAULT_FRAME_COUNT;
  const angle = frame?.angle ?? 0;
  const isLoading = settledCount < frameCount;
  const isSlow = isOnline && isLoading && !canRotate && hasWaited;
  const isHintVisible =
    !isLoading && canRotate && !hasRotated && !isAutoRotating && !isZoomed;
  const settleFirstFrame = () => setIsFirstFrameSettled(true);

  return (
    <section aria-label="360° view">
      <div className="relative">
        <div
          ref={viewerRef}
          {...(isZoomed && KEYBOARD_MOVE_PROPS)}
          data-testid="product-viewer"
          className={`relative aspect-square overflow-hidden rounded-md border border-border bg-surface select-none ${canRotate || isZoomed ? 'cursor-grab active:cursor-grabbing' : ''} ${isZoomed ? 'touch-none' : 'touch-pan-y'}`}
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
            <span aria-hidden="true" className="tabular-nums">
              {settledCount} of {frameCount}
            </span>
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
            disabled={isLoading || !canRotate}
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
          disabled={!canRotate}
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
        {getInstruction({ isZoomed, canRotate, isSlow })}
      </p>
    </section>
  );
};

export default ProductViewer;
