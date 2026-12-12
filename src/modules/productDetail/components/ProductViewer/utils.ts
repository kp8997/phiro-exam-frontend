import type { Frame, Position } from '../../types';

const PIXELS_PER_FRAME = 12;
const LOADING_STEPS = [9, 3, 1];

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const getRotatedIndex = (
  startIndex: number,
  dragDistance: number,
  frameCount: number
) => {
  const rotatedIndex = startIndex + Math.round(dragDistance / PIXELS_PER_FRAME);

  return ((rotatedIndex % frameCount) + frameCount) % frameCount;
};

export const keepInsideViewer = ({ x, y }: Position, scale: number) => {
  const limit = (scale - 1) / 2;

  return { x: clamp(x, -limit, limit), y: clamp(y, -limit, limit) };
};

export const sortFromCoarseToFine = (frames: Frame[]) => [
  ...new Set(
    LOADING_STEPS.flatMap(step =>
      frames.filter(({ index }) => index % step === 0)
    )
  ),
];

const getFrameDistance = (from: number, to: number, frameCount: number) => {
  const distance = Math.abs(from - to);

  return Math.min(distance, frameCount - distance);
};

export const getNearestIndex = (
  frameIndex: number,
  loadedIndexes: number[],
  frameCount: number
) =>
  loadedIndexes.reduce(
    (nearestIndex, loadedIndex) =>
      getFrameDistance(frameIndex, loadedIndex, frameCount) <
      getFrameDistance(frameIndex, nearestIndex, frameCount)
        ? loadedIndex
        : nearestIndex,
    loadedIndexes[0] ?? 0
  );

type ViewerState = {
  isZoomed: boolean;
  canRotate: boolean;
  isSlow: boolean;
};

export const getInstruction = ({
  isZoomed,
  canRotate,
  isSlow,
}: ViewerState) => {
  if (isSlow) return 'Slow connection. You can order while this loads.';
  if (!canRotate) return 'Pinch or use the buttons to zoom.';
  if (isZoomed) return 'Drag to move the image. Use the slider to rotate.';

  return 'Drag to rotate. Pinch or use the buttons to zoom.';
};

export const getZoomText = (scale: number) => `${Number(scale.toFixed(1))}×`;
