import { Link } from 'react-router';

import ProductCard from '../../../shared/components/ProductCard';
import ProductCardSkeleton from '../../../shared/components/ProductCardSkeleton';
import type { Asset } from '../../../shared/types/assets';
import useGetProjectProducts from '../apiCalls/useGetProjectProducts';
import { RELATED_PRODUCT_COUNT } from '../constants';
import { getProjectLink } from '../utils';

const CARD_CLASSES = 'h-56 w-40 shrink-0 snap-start lg:w-auto lg:flex-1';
const SKELETON_IDS = Array.from(
  { length: RELATED_PRODUCT_COUNT },
  (_, index) => index
);

type RelatedProductsProps = {
  product: Asset;
};

const RelatedProducts = ({
  product: { id, project },
}: RelatedProductsProps) => {
  const { data = [], isPending } = useGetProjectProducts(project);
  const products = data
    .filter(product => product.id !== id)
    .slice(0, RELATED_PRODUCT_COUNT);

  if (!isPending && products.length === 0) return null;

  return (
    <section aria-labelledby="related-products" className="mt-12">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="related-products" className="text-2xl font-medium">
          More from {project}
        </h2>
        <Link
          to={getProjectLink(project)}
          viewTransition
          className="shrink-0 py-2 underline underline-offset-4"
        >
          View all
        </Link>
      </div>
      <ul className="-mx-4 mt-3 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:-mx-8 md:scroll-px-8 md:px-8">
        {isPending
          ? SKELETON_IDS.map(skeletonId => (
              <li key={skeletonId} aria-hidden="true" className={CARD_CLASSES}>
                <ProductCardSkeleton />
              </li>
            ))
          : products.map(product => (
              <li key={product.id} className={CARD_CLASSES}>
                <ProductCard product={product} isStatusVisible />
              </li>
            ))}
      </ul>
    </section>
  );
};

export default RelatedProducts;
