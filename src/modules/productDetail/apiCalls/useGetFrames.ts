import { useQuery } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { GetFramesResponse } from '../types';

const getFrames = (productId: string) =>
  request<GetFramesResponse>(`/api/products/${productId}/frames`);

const useGetFrames = (productId: string) =>
  useQuery({
    queryKey: ['frames', productId],
    queryFn: () => getFrames(productId),
    select: response => response.frames,
    staleTime: Infinity,
  });

export default useGetFrames;
