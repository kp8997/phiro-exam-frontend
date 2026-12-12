import { ASSET_STATUSES } from '../../shared/constants/assetStatuses';
import type { CatalogFilters, FilterField, FilterOption } from './types';

const PROJECTS = [
  'Atelier North',
  'Copper Hill',
  'Fjord House',
  'Granite Court',
  'Harbour View',
  'Linden Park',
  'Maple Residences',
  'Nordic Loft',
  'Riverside Studios',
  'Sunrise Tower',
];
const PAGE_SIZES = ['20', '50', '100', '200'];

const ALL_OPTION: FilterOption = { value: '', text: 'All' };

const toOption = (value: string): FilterOption => ({ value, text: value });

export const MAX_KEYWORD_LENGTH = 100;

export const DEFAULT_FILTERS: CatalogFilters = {
  q: '',
  status: 'approved',
  project: '',
  limit: '200',
};

export const FILTER_FIELDS: FilterField[] = [
  {
    name: 'status',
    label: 'Status',
    options: [
      ALL_OPTION,
      ...Object.entries(ASSET_STATUSES).map(([value, { text }]) => ({
        value,
        text,
      })),
    ],
  },
  {
    name: 'project',
    label: 'Project',
    options: [ALL_OPTION, ...PROJECTS.map(toOption)],
  },
  {
    name: 'limit',
    label: 'Per page',
    options: PAGE_SIZES.map(toOption),
  },
];
