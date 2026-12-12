import Button from '../../../shared/components/Button';

type EmptyStateProps = {
  keyword: string;
  onClearSearch: VoidFunction;
};

const EmptyState = ({ keyword, onClearSearch }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-4 py-12">
    <div className="text-center">
      <p className="font-medium wrap-anywhere">No products match “{keyword}”</p>
      <p className="text-text-subdued">
        Try a shorter name or only the product number.
      </p>
    </div>
    <Button text="Clear search" onClick={onClearSearch} />
  </div>
);

export default EmptyState;
