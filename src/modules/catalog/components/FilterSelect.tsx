import { ChevronDown } from 'lucide-react';

import type { FilterOption } from '../types';

type FilterSelectProps = {
  label: string;
  options: FilterOption[];
  value: string;
  isChanged: boolean;
  onChange: (value: string) => void;
};

const FilterSelect = ({
  label,
  options,
  value,
  isChanged,
  onChange,
}: FilterSelectProps) => (
  <label
    className={`relative flex h-12 min-w-0 items-center rounded-md border outline-accent transition-colors hover:border-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 md:h-9 md:text-sm ${isChanged ? 'border-accent bg-accent-light' : 'border-border-strong bg-surface'}`}
  >
    <span className="pointer-events-none absolute top-1 left-3 text-xs text-text-subdued md:static md:pl-3 md:text-sm">
      {label}
    </span>
    <select
      value={value}
      onChange={event => onChange(event.target.value)}
      className="dropdown h-full w-full min-w-0 truncate rounded-md outline-none pt-4 pr-2 pl-3 font-medium md:pt-0 md:pr-7 md:pl-1.5"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.text}
        </option>
      ))}
    </select>
    <ChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute top-1 right-2 size-4 text-text-subdued md:top-2.5"
    />
  </label>
);

export default FilterSelect;
