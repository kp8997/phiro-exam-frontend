import { useQuery } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { GetFramesResponse } from '../types';

const useGetFrames = (productId: string) =>
  useQuery({
    queryKey: ['frames', productId],
    queryFn: ({ signal }) =>
      request<GetFramesResponse>(`/api/products/${productId}/frames`, {
        signal,
      }),
    select: response => response.frames,
    staleTime: Infinity,
  });

export default useGetFrames;
