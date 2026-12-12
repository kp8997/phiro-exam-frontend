import { useParams } from 'react-router';

import ApiError from '../../../shared/api/ApiError';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import NotFound from '../../../shared/components/NotFound';
import useGetFrames from '../apiCalls/useGetFrames';
import useGetProduct from '../apiCalls/useGetProduct';
import ProductInfo from './ProductInfo';
import ProductViewer from './ProductViewer';
import StartJob from './StartJob';

const ProductDetail = () => {
  const { productId = '' } = useParams();
  const { data: product, isPending: isProductPending } =
    useGetProduct(productId);
  const { data: frames, error, isPending, refetch } = useGetFrames(productId);

  if (error instanceof ApiError && error.status === 404) return <NotFound />;

  const productName = product?.name ?? productId;

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
      <div className="mx-auto w-full max-w-[max(20rem,calc(100dvh-13rem))] lg:mx-0">
        {isPending && (
          <div
            role="status"
            aria-label="Loading 360° view"
            className="aspect-square animate-pulse rounded-md bg-placeholder motion-reduce:animate-none"
          />
        )}
        {error && (
          <ErrorMessage
            title="The 360° view could not be loaded"
            message={error.message}
            onRetry={refetch}
          />
        )}
        {frames && <ProductViewer key={productId} frames={frames} />}
      </div>

      <div className="flex flex-col gap-6 lg:w-80 lg:shrink-0">
        <h1 className="min-h-8 text-2xl font-semibold">
          {!isProductPending && productName}
        </h1>
        {product && <ProductInfo product={product} />}
        <StartJob
          key={productId}
          productId={productId}
          productName={productName}
        />
      </div>
    </div>
  );
};

export default ProductDetail;
