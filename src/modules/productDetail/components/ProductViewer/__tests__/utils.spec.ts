import { getRotatedIndex, keepInsideViewer } from '../utils';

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
