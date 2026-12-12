import { useParams } from 'react-router';

import ApiError from '../../../shared/api/ApiError';
import BackButton from '../../../shared/components/BackButton';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import NotFound from '../../../shared/components/NotFound';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import useGetFrames from '../apiCalls/useGetFrames';
import useGetProduct from '../apiCalls/useGetProduct';
import OrderProduct from './OrderProduct';
import ProductInfo from './ProductInfo';
import ProductViewer from './ProductViewer';
import RelatedProducts from './RelatedProducts';

const ProductDetail = () => {
  const { productId = '' } = useParams();
  const { data: product, isPending } = useGetProduct(productId);
  const { data: frames, error, refetch } = useGetFrames(productId);

  const productName = product?.name ?? productId;
  useDocumentTitle(productName);

  if (error instanceof ApiError && error.status === 404) return <NotFound />;

  return (
    <>
      <BackButton />
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <div className="mx-auto w-full max-w-[max(20rem,calc(100dvh-15rem))] lg:mx-0">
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
            productName={productName}
            product={product}
            isLoading={isPending}
          />
          <OrderProduct
            key={productId}
            productId={productId}
            productName={productName}
            productImageUrl={product?.url}
          />
        </div>
      </div>
      {product && <RelatedProducts product={product} />}
    </>
  );
};

export default ProductDetail;
