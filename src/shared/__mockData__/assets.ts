import type { Asset } from '../types/assets';

export const createMockAssets = (count: number, startNumber = 0): Asset[] =>
  Array.from({ length: count }, (_, index) => {
    const productNumber = startNumber + index;

    return {
      id: `ast_${productNumber}`,
      name: `Stella poster ${productNumber}`,
      project: 'Nordic Loft',
      status: 'approved',
      created_at: '2026-03-14T08:21:00Z',
      width: 500,
      height: 500,
      url: `/img/assets/ast_${productNumber}.png`,
    };
  });
