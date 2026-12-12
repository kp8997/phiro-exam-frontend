import {
  DEFAULT_FILTERS,
  FILTER_FIELDS,
  MAX_KEYWORD_LENGTH,
} from './constants';
import type { CatalogFilters } from './types';

export const getProductCountText = (count: number) =>
  `${count.toLocaleString('en')} ${count === 1 ? 'product' : 'products'}`;

export const parseFilters = (searchParams: URLSearchParams) => {
  const keyword = searchParams.get('q') ?? DEFAULT_FILTERS.q;
  const filters = {
    ...DEFAULT_FILTERS,
    q: keyword.slice(0, MAX_KEYWORD_LENGTH),
  };

  FILTER_FIELDS.forEach(({ name, options }) => {
    const option = options.find(
      ({ value }) => value === searchParams.get(name)
    );
    if (option) filters[name] = option.value;
  });

  return filters;
};

export const getChangedFilters = (filters: CatalogFilters) =>
  Object.entries(filters).filter(
    ([name, value]) => value !== DEFAULT_FILTERS[name as keyof CatalogFilters]
  );
