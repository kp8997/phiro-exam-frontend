import type { Asset } from '../../../shared/types/assets';

type ProductInfoProps = {
  product: Asset;
};

const ProductInfo = ({ product }: ProductInfoProps) => (
  <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
    <dt className="text-text-subdued">Project</dt>
    <dd>{product.project}</dd>
    <dt className="text-text-subdued">Status</dt>
    <dd className="capitalize">{product.status}</dd>
    <dt className="text-text-subdued">Product ID</dt>
    <dd>{product.id}</dd>
  </dl>
);

export default ProductInfo;
