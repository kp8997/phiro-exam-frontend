import Button from '../../../shared/components/Button';

type EmptyStateProps = {
  onClearSearch: VoidFunction;
};

const EmptyState = ({ onClearSearch }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-4 py-12">
    <div className="text-center">
      <p className="font-medium">No products match your search</p>
      <p className="text-text-subdued">
        Try a shorter name or only the product number.
      </p>
    </div>
    <Button text="Clear search" onClick={onClearSearch} />
  </div>
);

export default EmptyState;
