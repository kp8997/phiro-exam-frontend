import { useEffect } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';

import ProductCard from '../../../shared/components/ProductCard';
import ProductCardSkeleton from '../../../shared/components/ProductCardSkeleton';
import type { Asset } from '../../../shared/types/assets';
import useColumnCount from '../hooks/useColumnCount';

const CARD_HEIGHT = 240;
const OVERSCAN_ROWS = 2;
const SKELETON_COUNT = 24;
const SKELETON_DELAY_MS = 100;

const keepWindowScroll = () => {};

type ProductGridProps = {
  products: Asset[];
  total: number;
  loadMoreThreshold: number;
  isStatusVisible: boolean;
  hasMore: boolean;
  canLoadMore: boolean;
  onLoadMore: VoidFunction;
};

const ProductGrid = ({
  products,
  total,
  loadMoreThreshold,
  isStatusVisible,
  hasMore,
  canLoadMore,
  onLoadMore,
}: ProductGridProps) => {
  const columnCount = useColumnCount();
  const virtualizer = useWindowVirtualizer({
    count: products.length + (hasMore ? SKELETON_COUNT : 0),
    lanes: columnCount,
    estimateSize: () => CARD_HEIGHT,
    overscan: OVERSCAN_ROWS,
    scrollToFn: keepWindowScroll,
  });

  const virtualItems = virtualizer.getVirtualItems();
  const lastRenderedIndex = virtualItems.at(-1)?.index ?? 0;
  const isNearEnd = lastRenderedIndex >= products.length - loadMoreThreshold;

  useEffect(() => {
    if (isNearEnd && canLoadMore) onLoadMore();
  }, [isNearEnd, canLoadMore, onLoadMore]);

  return (
    <ul
      aria-label="Products"
      className="relative -mx-2"
      style={{ height: virtualizer.getTotalSize() }}
    >
      {virtualItems.map(({ index, lane, start }) => {
        const product = products[index];

        return (
          <li
            key={product?.id ?? index}
            aria-hidden={!product}
            aria-posinset={index + 1}
            aria-setsize={total}
            className="absolute top-0 p-2"
            style={{
              width: `${100 / columnCount}%`,
              height: CARD_HEIGHT,
              left: `${(100 / columnCount) * lane}%`,
              transform: `translateY(${start}px)`,
            }}
          >
            {product ? (
              <ProductCard
                product={product}
                isStatusVisible={isStatusVisible}
              />
            ) : (
              <ProductCardSkeleton delayMs={lane * SKELETON_DELAY_MS} />
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default ProductGrid;
