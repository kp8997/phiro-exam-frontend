import { DEFAULT_FILTERS, FILTER_FIELDS } from '../constants';
import type { CatalogFilters } from '../types';
import FilterSelect from './FilterSelect';

type FiltersProps = {
  filters: CatalogFilters;
  onChange: (changes: Partial<CatalogFilters>) => void;
};

const Filters = ({ filters, onChange }: FiltersProps) => (
  <div
    role="group"
    aria-label="Filters"
    className="grid grid-cols-[6rem_1fr_5.5rem] gap-2 sm:grid-cols-[11rem_16rem_10rem]"
  >
    {FILTER_FIELDS.map(({ name, label, options }) => (
      <FilterSelect
        key={name}
        label={label}
        options={options}
        value={filters[name]}
        isChanged={filters[name] !== DEFAULT_FILTERS[name]}
        onChange={value => onChange({ [name]: value })}
      />
    ))}
  </div>
);

export default Filters;
