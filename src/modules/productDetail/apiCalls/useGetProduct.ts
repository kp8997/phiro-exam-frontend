import {
  useQuery,
  useQueryClient,
  type InfiniteData,
  type QueryClient,
} from '@tanstack/react-query';

import { ASSETS_QUERY_KEY } from '../../../shared/api/constants';
import request from '../../../shared/api/request';
import type { Asset, GetAssetsResponse } from '../../../shared/types/assets';

const NAME_NUMBER_LENGTH = 4;

const findProduct = (products: Asset[], productId: string) =>
  products.find(({ id }) => id === productId);

const getCatalogProducts = (queryClient: QueryClient) =>
  queryClient
    .getQueriesData<InfiniteData<GetAssetsResponse>>({
      queryKey: ASSETS_QUERY_KEY,
    })
    .flatMap(([, data]) => data?.pages ?? [])
    .flatMap(page => page.items);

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
    initialData: () => findProduct(getCatalogProducts(queryClient), productId),
    staleTime: Infinity,
  });
};

export default useGetProduct;
