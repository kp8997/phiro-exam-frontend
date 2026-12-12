import { useQuery } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { GetAssetsResponse } from '../../../shared/types/assets';

const NAME_NUMBER_LENGTH = 4;

const searchProductByNumber = (productId: string, signal: AbortSignal) => {
  const params = new URLSearchParams({
    q: productId.slice(-NAME_NUMBER_LENGTH),
  });

  return request<GetAssetsResponse>(`/api/assets?${params}`, { signal });
};

const useGetProduct = (productId: string) =>
  useQuery({
    queryKey: ['product', productId],
    queryFn: ({ signal }) => searchProductByNumber(productId, signal),
    select: ({ items }) => items.find(({ id }) => id === productId),
    staleTime: Infinity,
  });

export default useGetProduct;
