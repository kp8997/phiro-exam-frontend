import { CARD_HEIGHT } from '../constants';

const SKELETON_IDS = Array.from({ length: 12 }, (_, index) => index);

const ProductGridSkeleton = () => (
  <div
    role="status"
    aria-label="Loading products"
    className="-mx-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6"
  >
    {SKELETON_IDS.map(id => (
      <div key={id} className="p-2" style={{ height: CARD_HEIGHT }}>
        <div className="h-full animate-pulse rounded-md bg-placeholder motion-reduce:animate-none" />
      </div>
    ))}
  </div>
);

export default ProductGridSkeleton;
