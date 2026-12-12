import { useSearchParams } from 'react-router';

import { DEFAULT_FILTERS } from '../constants';
import type { CatalogFilters } from '../types';
import { getChangedFilters, parseFilters } from '../utils';

const useCatalogFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseFilters(searchParams);

  const setFilters = (changes: Partial<CatalogFilters>) =>
    setSearchParams(getChangedFilters({ ...filters, ...changes }), {
      replace: true,
      flushSync: true,
    });

  return {
    filters,
    setFilters,
    resetFilters: () => setFilters(DEFAULT_FILTERS),
    hasChangedFilters: getChangedFilters(filters).length > 0,
  };
};

export default useCatalogFilters;
