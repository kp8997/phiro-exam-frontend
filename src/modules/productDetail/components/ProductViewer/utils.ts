import type { Position } from '../../types';

const PIXELS_PER_FRAME = 12;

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
