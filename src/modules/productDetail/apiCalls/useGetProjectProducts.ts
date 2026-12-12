import {
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { GetAssetsResponse } from '../../../shared/types/assets';
import {
  PROJECT_PRODUCTS_QUERY_KEY,
  RELATED_PRODUCT_COUNT,
} from '../constants';
import { getCachedProducts } from '../utils';

const PAGE_SIZE = RELATED_PRODUCT_COUNT + 1;

const getProjectProducts = async (project: string) => {
  const params = new URLSearchParams({ project, limit: String(PAGE_SIZE) });
  const { items } = await request<GetAssetsResponse>(`/api/assets?${params}`);

  return items;
};

const getCachedProjectProducts = (
  queryClient: QueryClient,
  projectName: string
) => {
  const products = getCachedProducts(queryClient)
    .filter(({ project }) => project === projectName)
    .slice(0, PAGE_SIZE);

  return products.length === PAGE_SIZE ? products : undefined;
};

const useGetProjectProducts = (project: string) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: [...PROJECT_PRODUCTS_QUERY_KEY, project],
    queryFn: () => getProjectProducts(project),
    initialData: () => getCachedProjectProducts(queryClient, project),
    staleTime: Infinity,
  });
};

export default useGetProjectProducts;
