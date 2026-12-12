import { useEffect } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';

import { CARD_HEIGHT } from '../constants';
import useColumnCount from '../hooks/useColumnCount';
import type { Asset } from '../../../shared/types/assets';
import ProductCard from './ProductCard';

const OVERSCAN_ROWS = 2;
const LOAD_MORE_THRESHOLD = 30;

const keepWindowScroll = () => {};

type ProductGridProps = {
  products: Asset[];
  canLoadMore: boolean;
  onLoadMore: VoidFunction;
};

const ProductGrid = ({
  products,
  canLoadMore,
  onLoadMore,
}: ProductGridProps) => {
  const columnCount = useColumnCount();
  const virtualizer = useWindowVirtualizer({
    count: products.length,
    lanes: columnCount,
    estimateSize: () => CARD_HEIGHT,
    overscan: OVERSCAN_ROWS,
    scrollToFn: keepWindowScroll,
  });

  const virtualItems = virtualizer.getVirtualItems();
  const lastRenderedIndex = virtualItems.at(-1)?.index ?? 0;
  const isNearEnd = lastRenderedIndex >= products.length - LOAD_MORE_THRESHOLD;

  useEffect(() => {
    if (isNearEnd && canLoadMore) onLoadMore();
  }, [isNearEnd, canLoadMore, onLoadMore]);

  return (
    <ul
      aria-label="Products"
      className="relative -mx-2"
      style={{ height: virtualizer.getTotalSize() }}
    >
      {virtualItems.map(({ index, lane, start }) => (
        <li
          key={products[index].id}
          className="absolute top-0 p-2 transition-opacity duration-200 starting:opacity-0"
          style={{
            width: `${100 / columnCount}%`,
            height: CARD_HEIGHT,
            left: `${(100 / columnCount) * lane}%`,
            transform: `translateY(${start}px)`,
          }}
        >
          <ProductCard product={products[index]} />
        </li>
      ))}
    </ul>
  );
};

export default ProductGrid;
