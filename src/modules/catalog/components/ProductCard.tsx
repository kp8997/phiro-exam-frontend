import { Link, generatePath } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import type { Asset } from '../../../shared/types/assets';

type ProductCardProps = {
  product: Asset;
};

const ProductCard = ({ product }: ProductCardProps) => (
  <Link
    to={generatePath(ROUTES.PRODUCT_DETAIL, { productId: product.id })}
    className="group flex h-full flex-col"
  >
    <div className="min-h-0 flex-1 overflow-hidden rounded-md bg-placeholder">
      <img
        src={product.url}
        alt=""
        width={product.width}
        height={product.height}
        loading="lazy"
        className="size-full object-cover transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />
    </div>
    <p className="mt-2 truncate text-sm font-medium group-hover:underline">
      {product.name}
    </p>
    <p className="truncate text-sm text-text-subdued">{product.project}</p>
  </Link>
);

export default ProductCard;
