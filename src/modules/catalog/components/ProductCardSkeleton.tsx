import Skeleton from '../../../shared/components/Skeleton';

type ProductCardSkeletonProps = {
  delayMs: number;
};

const ProductCardSkeleton = ({ delayMs }: ProductCardSkeletonProps) => (
  <div className="flex h-full flex-col">
    <Skeleton className="min-h-0 flex-1" delayMs={delayMs} />
    <Skeleton className="mt-3 h-4 w-4/5" delayMs={delayMs} />
    <Skeleton className="mt-1 h-4 w-1/2" delayMs={delayMs} />
  </div>
);

export default ProductCardSkeleton;
