import { LoaderCircle, Search, X } from 'lucide-react';

import { MAX_KEYWORD_LENGTH } from '../constants';

const ICON_CLASSES =
  'pointer-events-none absolute top-3 left-3 size-5 text-text-subdued transition-opacity duration-200';

type SearchInputProps = {
  value: string;
  isSearching: boolean;
  onChange: (value: string) => void;
};

const SearchInput = ({ value, isSearching, onChange }: SearchInputProps) => (
  <div className="relative w-full lg:w-80">
    <Search
      aria-hidden="true"
      className={`${ICON_CLASSES} ${isSearching ? 'opacity-0' : ''}`}
    />
    <LoaderCircle
      aria-hidden="true"
      className={`animate-spin ${ICON_CLASSES} ${isSearching ? '' : 'opacity-0'}`}
    />
    <input
      type="search"
      aria-label="Search products by name"
      placeholder="Search by name"
      maxLength={MAX_KEYWORD_LENGTH}
      value={value}
      onChange={event => onChange(event.target.value)}
      className="h-11 w-full rounded-md border border-border-strong bg-surface px-10 placeholder:text-text-subdued [&::-webkit-search-cancel-button]:hidden"
    />
    {value && (
      <button
        type="button"
        aria-label="Clear search"
        onClick={() => onChange('')}
        className="absolute top-0 right-0 flex size-11 cursor-pointer items-center justify-center text-text-subdued transition-colors hover:text-text"
      >
        <X aria-hidden="true" className="size-5" />
      </button>
    )}
  </div>
);

export default SearchInput;
