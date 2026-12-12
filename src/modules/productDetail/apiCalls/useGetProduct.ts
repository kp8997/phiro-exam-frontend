import { useQuery, useQueryClient } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { Asset, GetAssetsResponse } from '../../../shared/types/assets';
import { getCachedProducts } from '../utils';

const NAME_NUMBER_LENGTH = 4;

const findProduct = (products: Asset[], productId: string) =>
  products.find(({ id }) => id === productId);

const getProduct = async (productId: string) => {
  const params = new URLSearchParams({
    q: productId.slice(-NAME_NUMBER_LENGTH),
  });
  const { items } = await request<GetAssetsResponse>(`/api/assets?${params}`);

  return findProduct(items, productId) ?? null;
};

const useGetProduct = (productId: string) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProduct(productId),
    initialData: () => findProduct(getCachedProducts(queryClient), productId),
    staleTime: Infinity,
  });
};

export default useGetProduct;
