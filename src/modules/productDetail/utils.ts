import type { InfiniteData, QueryClient } from '@tanstack/react-query';
import { createSearchParams } from 'react-router';

import { ROUTES } from '../../routes/constants';
import { ASSETS_QUERY_KEY } from '../../shared/api/constants';
import type { Asset, GetAssetsResponse } from '../../shared/types/assets';
import { PROJECT_PRODUCTS_QUERY_KEY } from './constants';

export const getProjectLink = (project: string) => ({
  pathname: ROUTES.CATALOG,
  search: createSearchParams({ project }).toString(),
});

export const getCachedProducts = (queryClient: QueryClient) => {
  const catalogProducts = queryClient
    .getQueriesData<InfiniteData<GetAssetsResponse>>({
      queryKey: ASSETS_QUERY_KEY,
    })
    .flatMap(([, data]) => data?.pages ?? [])
    .flatMap(page => page.items);

  const projectProducts = queryClient
    .getQueriesData<Asset[]>({ queryKey: PROJECT_PRODUCTS_QUERY_KEY })
    .flatMap(([, products]) => products ?? []);

  const products = [...catalogProducts, ...projectProducts];

  return [...new Map(products.map(product => [product.id, product])).values()];
};
