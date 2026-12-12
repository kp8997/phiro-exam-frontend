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
    className={`relative flex h-13 min-w-0 items-center rounded-md border transition-colors hover:border-accent sm:h-11 ${isChanged ? 'border-accent bg-accent-light' : 'border-border-strong bg-surface'}`}
  >
    <span className="pointer-events-none absolute top-1.5 left-3 text-xs whitespace-nowrap text-text-subdued sm:static sm:pl-3 sm:text-base">
      {label}
    </span>
    <select
      value={value}
      onChange={event => onChange(event.target.value)}
      className="dropdown h-full w-full min-w-0 truncate rounded-md pt-5 pr-2 pl-3 font-medium sm:pt-0 sm:pr-8 sm:pl-2"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.text}
        </option>
      ))}
    </select>
    <ChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute top-1.5 right-1.5 size-4 text-text-subdued sm:top-3 sm:right-2 sm:size-5"
    />
  </label>
);

export default FilterSelect;
