import { useInfiniteQuery } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { GetAssetsResponse } from '../types';

const PAGE_SIZE = 100;

const getAssets = (cursor: string, signal: AbortSignal) => {
  const params = new URLSearchParams({ limit: String(PAGE_SIZE), cursor });

  return request<GetAssetsResponse>(`/api/assets?${params}`, { signal });
};

const useGetAssets = () =>
  useInfiniteQuery({
    queryKey: ['assets'],
    queryFn: ({ pageParam, signal }) => getAssets(pageParam, signal),
    initialPageParam: '',
    getNextPageParam: lastPage => lastPage.next_cursor,
  });

export default useGetAssets;
