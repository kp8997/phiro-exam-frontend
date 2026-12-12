import { memo } from 'react';
import { Link, generatePath } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import Badge from '../../../shared/components/Badge';
import FadeImage from '../../../shared/components/FadeImage';
import { ASSET_STATUSES } from '../../../shared/constants/assetStatuses';
import type { Asset } from '../../../shared/types/assets';

type ProductCardProps = {
  product: Asset;
  isStatusVisible: boolean;
};

const ProductCard = ({ product, isStatusVisible }: ProductCardProps) => (
  <Link
    to={generatePath(ROUTES.PRODUCT_DETAIL, { productId: product.id })}
    viewTransition
    className="group flex h-full flex-col"
  >
    <div className="relative min-h-0 flex-1 overflow-hidden rounded-md bg-placeholder">
      <FadeImage
        src={product.url}
        alt=""
        width={product.width}
        height={product.height}
        loading="lazy"
        className="size-full object-cover group-hover:scale-105"
      />
      {isStatusVisible && (
        <div className="absolute bottom-2 left-2">
          <Badge {...ASSET_STATUSES[product.status]} />
        </div>
      )}
    </div>
    <p className="mt-2 truncate text-sm font-medium group-hover:underline">
      {product.name}
    </p>
    <p className="truncate text-sm text-text-subdued">{product.project}</p>
  </Link>
);

export default memo(ProductCard);
