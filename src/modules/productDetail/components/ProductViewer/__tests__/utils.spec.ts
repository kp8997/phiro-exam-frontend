import {
  getInstruction,
  getNearestIndex,
  getRotatedIndex,
  getZoomText,
  keepInsideViewer,
  sortFromCoarseToFine,
} from '../utils';

describe('getRotatedIndex', () => {
  it.each([
    { name: 'dragging right', startIndex: 0, distance: 24, expected: 2 },
    { name: 'dragging left', startIndex: 5, distance: -24, expected: 3 },
    { name: 'passing 0°', startIndex: 0, distance: -12, expected: 35 },
    { name: 'passing 350°', startIndex: 35, distance: 12, expected: 0 },
    { name: 'more than one turn', startIndex: 1, distance: 864, expected: 1 },
  ])('returns $expected for $name', ({ startIndex, distance, expected }) => {
    expect(getRotatedIndex(startIndex, distance, 36)).toBe(expected);
  });
});

describe('keepInsideViewer', () => {
  it('keeps the image centred when it is not zoomed', () => {
    expect(keepInsideViewer({ x: 0.4, y: 0.4 }, 1)).toEqual({ x: 0, y: 0 });
  });

  it('stops at the edge of the zoomed image', () => {
    expect(keepInsideViewer({ x: 2, y: -0.25 }, 2)).toEqual({
      x: 0.5,
      y: -0.25,
    });
  });
});

describe('sortFromCoarseToFine', () => {
  it('starts with the four sides, then fills the gaps', () => {
    const frames = Array.from({ length: 36 }, (_, index) => ({
      index,
      angle: index * 10,
      url: `/${index}.png`,
      width: 1920,
      height: 1920,
    }));
    const indexes = sortFromCoarseToFine(frames).map(({ index }) => index);

    expect(indexes.slice(0, 6)).toEqual([0, 9, 18, 27, 3, 6]);
    expect(new Set(indexes).size).toBe(36);
  });
});

describe('getNearestIndex', () => {
  it.each([
    { name: 'a loaded frame', frameIndex: 9, expected: 9 },
    { name: 'a frame between two loaded frames', frameIndex: 14, expected: 18 },
    { name: 'a frame close to a full turn', frameIndex: 34, expected: 0 },
  ])('returns $expected for $name', ({ frameIndex, expected }) => {
    expect(getNearestIndex(frameIndex, [0, 9, 18, 27], 36)).toBe(expected);
  });

  it('returns the first frame when nothing is loaded', () => {
    expect(getNearestIndex(5, [], 36)).toBe(0);
  });
});

describe('getInstruction', () => {
  it.each([
    { isZoomed: false, canRotate: true, isSlow: false, expected: /^Drag to r/ },
    { isZoomed: true, canRotate: true, isSlow: false, expected: /^Drag to m/ },
    { isZoomed: true, canRotate: false, isSlow: false, expected: /^Pinch/ },
    { isZoomed: false, canRotate: false, isSlow: true, expected: /^Slow/ },
  ])('matches $expected', ({ expected, ...state }) => {
    expect(getInstruction(state)).toMatch(expected);
  });
});

describe('getZoomText', () => {
  it.each([
    { scale: 1, expected: '1×' },
    { scale: 2.4639, expected: '2.5×' },
    { scale: 4, expected: '4×' },
  ])('returns $expected for $scale', ({ scale, expected }) => {
    expect(getZoomText(scale)).toBe(expected);
  });
});
