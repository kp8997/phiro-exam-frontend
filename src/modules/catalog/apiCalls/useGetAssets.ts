import {
  keepPreviousData,
  useInfiniteQuery,
  type InfiniteData,
} from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { GetAssetsResponse } from '../../../shared/types/assets';

const PAGE_SIZE = 100;

type GetAssetsParams = {
  keyword: string;
  cursor: string;
  signal: AbortSignal;
};

const getAssets = ({ keyword, cursor, signal }: GetAssetsParams) => {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    q: keyword,
    cursor,
  });

  return request<GetAssetsResponse>(`/api/assets?${params}`, { signal });
};

const selectProducts = ({ pages }: InfiniteData<GetAssetsResponse>) => ({
  products: pages.flatMap(page => page.items),
  total: pages[0].total,
});

const useGetAssets = (keyword: string) =>
  useInfiniteQuery({
    queryKey: ['assets', keyword],
    queryFn: ({ pageParam, signal }) =>
      getAssets({ keyword, cursor: pageParam, signal }),
    initialPageParam: '',
    getNextPageParam: lastPage => lastPage.next_cursor,
    select: selectProducts,
    placeholderData: keepPreviousData,
    staleTime: Infinity,
  });

export default useGetAssets;
