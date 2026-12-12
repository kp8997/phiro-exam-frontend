import BackToTopButton from '../../../shared/components/BackToTopButton';
import Button from '../../../shared/components/Button';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import PageHeader from '../../../shared/components/PageHeader';
import useDebounce from '../../../shared/hooks/useDebounce';
import type { Asset } from '../../../shared/types/assets';
import useGetAssets from '../apiCalls/useGetAssets';
import useCatalogFilters from '../hooks/useCatalogFilters';
import { getProductCountText } from '../utils';
import EmptyState from './EmptyState';
import Filters from './Filters';
import ProductGrid from './ProductGrid';
import SearchInput from './SearchInput';

const SEARCH_DELAY_MS = 300;
const NO_PRODUCTS: Asset[] = [];

const Catalog = () => {
  const { filters, setFilters, resetFilters, hasChangedFilters } =
    useCatalogFilters();
  const debouncedKeyword = useDebounce(filters.q, SEARCH_DELAY_MS);
  const keyword = filters.q && debouncedKeyword;
  const {
    data,
    isError,
    isPending,
    isPlaceholderData,
    isFetching,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetAssets({ ...filters, q: keyword });

  const isSearching = filters.q !== keyword || isPlaceholderData;
  const hasFailed = isError && !isFetching;
  const loadingText = isPending ? 'Loading products…' : '';

  return (
    <>
      <PageHeader
        title="Catalog"
        summary={data ? getProductCountText(data.total) : loadingText}
      >
        {hasChangedFilters && <Button text="Reset" onClick={resetFilters} />}
      </PageHeader>

      <div className="top-0 z-10 mb-1 flex [@media(min-height:30rem)]:sticky flex-col gap-2 bg-background py-3 lg:flex-row lg:justify-between">
        <SearchInput
          value={filters.q}
          isSearching={isSearching}
          onChange={q => setFilters({ q })}
        />
        <Filters filters={filters} onChange={setFilters} />
      </div>

      <div
        aria-busy={isSearching}
        className="transition-opacity duration-300 aria-busy:opacity-30"
      >
        {data?.total === 0 ? (
          <EmptyState
            canSearchWider={!!(filters.status || filters.project)}
            onSearchWider={() => setFilters({ status: '', project: '' })}
            onReset={resetFilters}
          />
        ) : (
          <ProductGrid
            products={data?.products ?? NO_PRODUCTS}
            loadMoreThreshold={Number(filters.limit) / 2}
            isStatusVisible={!filters.status}
            hasMore={!hasFailed && (isPending || hasNextPage)}
            canLoadMore={hasNextPage && !isFetching && !hasFailed}
            onLoadMore={fetchNextPage}
          />
        )}
      </div>

      {hasFailed && (
        <ErrorMessage
          title="We couldn’t load the products"
          onRetry={data ? fetchNextPage : refetch}
        />
      )}

      <BackToTopButton />
    </>
  );
};

export default Catalog;
