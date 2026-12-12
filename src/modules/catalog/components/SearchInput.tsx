import { useRef } from 'react';
import { LoaderCircle, Search, X } from 'lucide-react';

import { MAX_KEYWORD_LENGTH } from '../constants';

const ICON_CLASSES =
  'pointer-events-none absolute inset-y-0 left-3 my-auto size-5 md:size-4 text-text-subdued transition-opacity duration-200';

type SearchInputProps = {
  value: string;
  isSearching: boolean;
  onChange: (value: string) => void;
};

const SearchInput = ({ value, isSearching, onChange }: SearchInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div className="relative min-w-0 flex-1">
      <Search
        aria-hidden="true"
        className={`${ICON_CLASSES} ${isSearching ? 'opacity-0' : ''}`}
      />
      <LoaderCircle
        aria-hidden="true"
        className={`animate-spin ${ICON_CLASSES} ${isSearching ? '' : 'opacity-0'}`}
      />
      <input
        ref={inputRef}
        type="search"
        aria-label="Search products by name"
        placeholder="Search by name"
        maxLength={MAX_KEYWORD_LENGTH}
        value={value}
        onChange={event => onChange(event.target.value)}
        className="h-11 w-full rounded-md border border-border-strong bg-surface px-10 text-ellipsis md:h-9 md:px-9 md:text-sm placeholder:text-text-subdued [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={clear}
          className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-text-subdued transition-colors hover:text-text"
        >
          <X aria-hidden="true" className="size-5 md:size-4" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
