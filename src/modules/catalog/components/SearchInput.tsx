const MAX_KEYWORD_LENGTH = 100;

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

const SearchInput = ({ value, onChange }: SearchInputProps) => (
  <input
    type="search"
    aria-label="Search products by name"
    placeholder="Search by name"
    maxLength={MAX_KEYWORD_LENGTH}
    value={value}
    onChange={event => onChange(event.target.value)}
    className="h-11 w-full rounded-md border border-border-strong bg-surface px-3 placeholder:text-text-subdued sm:w-80"
  />
);

export default SearchInput;
