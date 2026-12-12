import Skeleton from '../../../shared/components/Skeleton';
import { ASSET_STATUSES } from '../../../shared/constants/assetStatuses';
import type { Asset } from '../../../shared/types/assets';

type ProductInfoProps = {
  productId: string;
  product?: Asset | null;
  isLoading: boolean;
};

const ProductInfo = ({ productId, product, isLoading }: ProductInfoProps) => {
  const details = [
    { label: 'Project', value: product?.project },
    { label: 'Status', value: product && ASSET_STATUSES[product.status].text },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-medium">
        {isLoading ? (
          <Skeleton className="h-9 w-4/5" />
        ) : (
          (product?.name ?? productId)
        )}
      </h1>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        {details.map(({ label, value }) => (
          <div key={label} className="col-span-2 grid grid-cols-subgrid">
            <dt className="text-text-subdued">{label}</dt>
            <dd>
              {isLoading ? <Skeleton className="h-6 w-32" /> : (value ?? '–')}
            </dd>
          </div>
        ))}
        <div className="col-span-2 grid grid-cols-subgrid">
          <dt className="text-text-subdued">Product ID</dt>
          <dd>{productId}</dd>
        </div>
      </dl>
    </div>
  );
};

export default ProductInfo;
