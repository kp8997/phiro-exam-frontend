import type { ReactNode } from 'react';
import { Link, createSearchParams } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import Skeleton from '../../../shared/components/Skeleton';
import { ASSET_STATUSES } from '../../../shared/constants/assetStatuses';
import type { Asset } from '../../../shared/types/assets';

const getProjectLink = (project: string) => ({
  pathname: ROUTES.CATALOG,
  search: createSearchParams({ project }).toString(),
});

type DetailProps = {
  label: string;
  isLoading?: boolean;
  children: ReactNode;
};

const Detail = ({ label, isLoading = false, children }: DetailProps) => (
  <div className="col-span-2 grid grid-cols-subgrid">
    <dt className="text-text-subdued">{label}</dt>
    <dd>{isLoading ? <Skeleton className="h-6 w-32" /> : children}</dd>
  </div>
);

type ProductInfoProps = {
  productId: string;
  productName: string;
  product?: Asset | null;
  isLoading: boolean;
};

const ProductInfo = ({
  productId,
  productName,
  product,
  isLoading,
}: ProductInfoProps) => (
  <div className="flex flex-col gap-6">
    <h1 className="text-3xl font-medium">
      {isLoading ? <Skeleton className="h-9 w-4/5" /> : productName}
    </h1>
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
      <Detail label="Project" isLoading={isLoading}>
        {product ? (
          <Link
            to={getProjectLink(product.project)}
            viewTransition
            className="underline underline-offset-4"
          >
            {product.project}
          </Link>
        ) : (
          '–'
        )}
      </Detail>
      <Detail label="Status" isLoading={isLoading}>
        {product ? ASSET_STATUSES[product.status].text : '–'}
      </Detail>
      <Detail label="Product ID">{productId}</Detail>
    </dl>
  </div>
);

export default ProductInfo;
