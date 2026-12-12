import { useParams } from 'react-router';

import ApiError from '../../../shared/api/ApiError';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import NotFound from '../../../shared/components/NotFound';
import useGetFrames from '../apiCalls/useGetFrames';
import useGetProduct from '../apiCalls/useGetProduct';
import OrderProduct from './OrderProduct';
import ProductInfo from './ProductInfo';
import ProductViewer from './ProductViewer';

const ProductDetail = () => {
  const { productId = '' } = useParams();
  const { data: product, isPending } = useGetProduct(productId);
  const { data: frames, error, refetch } = useGetFrames(productId);

  if (error instanceof ApiError && error.status === 404) return <NotFound />;

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
      <div className="mx-auto w-full max-w-[max(20rem,calc(100dvh-13rem))] lg:mx-0">
        {error ? (
          <div className="flex aspect-square items-center justify-center rounded-md border border-border bg-surface">
            <ErrorMessage
              title="We couldn’t load the 360° view"
              onRetry={refetch}
            />
          </div>
        ) : (
          <ProductViewer key={productId} frames={frames} />
        )}
      </div>

      <div className="flex flex-col gap-6 lg:min-w-80 lg:flex-1">
        <ProductInfo
          productId={productId}
          product={product}
          isLoading={isPending}
        />
        <OrderProduct
          key={productId}
          productId={productId}
          productName={product?.name ?? productId}
          productImageUrl={product?.url}
        />
      </div>
    </div>
  );
};

export default ProductDetail;
