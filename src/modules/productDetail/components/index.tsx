import { useParams } from 'react-router';

const ProductDetail = () => {
  const { productId } = useParams();

  return (
    <>
      <h1 className="text-2xl font-semibold">Product detail</h1>
      <p>{productId}</p>
    </>
  );
};

export default ProductDetail;
