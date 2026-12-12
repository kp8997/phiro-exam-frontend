import BackToTopButton from '../../../shared/components/BackToTopButton';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import useDebounce from '../../../shared/hooks/useDebounce';
import useGetAssets from '../apiCalls/useGetAssets';
import useSearchKeyword from '../hooks/useSearchKeyword';
import EmptyState from './EmptyState';
import ProductGrid from './ProductGrid';
import ProductGridSkeleton from './ProductGridSkeleton';
import SearchInput from './SearchInput';

const SEARCH_DELAY_MS = 300;

const Catalog = () => {
  const { keyword, setKeyword } = useSearchKeyword();
  const debouncedKeyword = useDebounce(keyword, SEARCH_DELAY_MS);
  const {
    data,
    error,
    isPending,
    isPlaceholderData,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetAssets(debouncedKeyword);

  return (
    <>
      <div className="sticky top-0 z-10 -mt-3 mb-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-background py-3">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-semibold">Catalog</h1>
          {data && (
            <p className="text-text-subdued tabular-nums">
              {data.total.toLocaleString('en')}{' '}
              {data.total === 1 ? 'product' : 'products'}
            </p>
          )}
        </div>
        <SearchInput value={keyword} onChange={setKeyword} />
      </div>

      {isPending && <ProductGridSkeleton />}

      {data && (
        <div
          aria-busy={isPlaceholderData}
          className="transition-opacity duration-200 aria-busy:opacity-50 aria-busy:delay-300"
        >
          {data.total === 0 ? (
            <EmptyState onClearSearch={() => setKeyword('')} />
          ) : (
            <ProductGrid
              products={data.products}
              canLoadMore={hasNextPage && !isFetching && !error}
              onLoadMore={fetchNextPage}
            />
          )}
        </div>
      )}

      {isFetchingNextPage && (
        <p role="status" className="py-6 text-center text-text-subdued">
          Loading more products…
        </p>
      )}

      {error && (
        <ErrorMessage
          title="Products could not be loaded"
          message={error.message}
          onRetry={data ? fetchNextPage : refetch}
        />
      )}

      <BackToTopButton />
    </>
  );
};

export default Catalog;
