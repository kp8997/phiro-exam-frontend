import type { Frame } from '../../types';
import { MAX_SCALE, MIN_SCALE } from './constants';
import usePreloadImages from './usePreloadImages';
import useViewerGestures from './useViewerGestures';
import ZoomButton from './ZoomButton';

const ZOOM_STEP = 1;

type ProductViewerProps = {
  frames: Frame[];
};

const ProductViewer = ({ frames }: ProductViewerProps) => {
  const settledCount = usePreloadImages(frames);
  const {
    viewerRef,
    frameIndex,
    setFrameIndex,
    scale,
    zoomTo,
    position,
    isZoomed,
  } = useViewerGestures(frames.length);

  const { url, angle, width, height } = frames[frameIndex];
  const isLoading = settledCount < frames.length;

  return (
    <section aria-label="360° view">
      <div
        ref={viewerRef}
        data-testid="product-viewer"
        className={`relative aspect-square cursor-grab overflow-hidden rounded-md border border-border bg-surface select-none active:cursor-grabbing ${isZoomed ? 'touch-none' : 'touch-pan-y'}`}
      >
        <img
          src={url}
          alt={`Product at ${angle}°`}
          width={width}
          height={height}
          decoding="sync"
          draggable={false}
          className="pointer-events-none size-full"
          style={{
            transform: `translate(${position.x * 100}%, ${position.y * 100}%) scale(${scale})`,
          }}
        />
        {isLoading && (
          <p
            role="status"
            className="absolute inset-x-0 bottom-3 text-center text-sm text-text-subdued tabular-nums"
          >
            Loading 360° view: {settledCount} of {frames.length}
          </p>
        )}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <input
          type="range"
          aria-label="Rotate product"
          aria-valuetext={`${angle}°`}
          min={0}
          max={frames.length - 1}
          value={frameIndex}
          onChange={event => setFrameIndex(Number(event.target.value))}
          className="h-11 min-w-0 flex-1 cursor-pointer"
        />
        <ZoomButton
          label="Zoom out"
          iconPath="M5 12h14"
          disabled={scale === MIN_SCALE}
          onClick={() => zoomTo(scale - ZOOM_STEP)}
        />
        <ZoomButton
          label="Zoom in"
          iconPath="M12 5v14M5 12h14"
          disabled={scale === MAX_SCALE}
          onClick={() => zoomTo(scale + ZOOM_STEP)}
        />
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
