import BackToTopButton from '../../../shared/components/BackToTopButton';
import ErrorMessage from '../../../shared/components/ErrorMessage';
import PageHeader from '../../../shared/components/PageHeader';
import useDebounce from '../../../shared/hooks/useDebounce';
import type { Asset } from '../../../shared/types/assets';
import useGetAssets from '../apiCalls/useGetAssets';
import useSearchKeyword from '../hooks/useSearchKeyword';
import { getProductCountText } from '../utils';
import EmptyState from './EmptyState';
import ProductGrid from './ProductGrid';
import SearchInput from './SearchInput';

const SEARCH_DELAY_MS = 300;
const NO_PRODUCTS: Asset[] = [];

const Catalog = () => {
  const { keyword, setKeyword } = useSearchKeyword();
  const debouncedKeyword = useDebounce(keyword, SEARCH_DELAY_MS);
  const {
    data,
    isError,
    isPending,
    isPlaceholderData,
    isFetching,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetAssets(debouncedKeyword);
  const isSearching = keyword !== debouncedKeyword || isPlaceholderData;
  const hasFailed = isError && !isFetching;
  const loadingText = isPending ? 'Loading products…' : '';
  const summary = data ? getProductCountText(data.total) : loadingText;

  return (
    <>
      <div className="sticky top-0 z-10 -mt-3 mb-1 bg-background py-3">
        <PageHeader title="Catalog" summary={summary}>
          <SearchInput
            value={keyword}
            isSearching={isSearching}
            onChange={setKeyword}
          />
        </PageHeader>
      </div>

      <div
        aria-busy={isSearching}
        className="transition-opacity duration-300 aria-busy:opacity-30"
      >
        {data?.total === 0 ? (
          <EmptyState onClearSearch={() => setKeyword('')} />
        ) : (
          <ProductGrid
            products={data?.products ?? NO_PRODUCTS}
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
