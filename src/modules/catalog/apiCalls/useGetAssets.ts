import {
  keepPreviousData,
  useInfiniteQuery,
  type InfiniteData,
} from '@tanstack/react-query';

import { ASSETS_QUERY_KEY } from '../../../shared/api/constants';
import request from '../../../shared/api/request';
import type { GetAssetsResponse } from '../../../shared/types/assets';

const PAGE_SIZE = 200;
const CACHE_TIME_MS = 30 * 60 * 1000;

const getAssets = (keyword: string, cursor: string) => {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    q: keyword,
    cursor,
  });

  return request<GetAssetsResponse>(`/api/assets?${params}`);
};

const selectProducts = ({ pages }: InfiniteData<GetAssetsResponse>) => ({
  products: pages.flatMap(page => page.items),
  total: pages[0].total,
});

const useGetAssets = (keyword: string) =>
  useInfiniteQuery({
    queryKey: [...ASSETS_QUERY_KEY, keyword],
    queryFn: ({ pageParam }) => getAssets(keyword, pageParam),
    initialPageParam: '',
    getNextPageParam: lastPage => lastPage.next_cursor,
    select: selectProducts,
    placeholderData: keepPreviousData,
    staleTime: Infinity,
    gcTime: CACHE_TIME_MS,
  });

export default useGetAssets;
