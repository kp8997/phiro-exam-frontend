export type CatalogFilters = {
  q: string;
  status: string;
  project: string;
  limit: string;
};

export type FilterOption = {
  value: string;
  text: string;
};

export type FilterField = {
  name: 'status' | 'project' | 'limit';
  label: string;
  options: FilterOption[];
};
