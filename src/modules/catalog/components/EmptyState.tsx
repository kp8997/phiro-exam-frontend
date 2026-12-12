import { SearchX } from 'lucide-react';

import Button from '../../../shared/components/Button';
import Message from '../../../shared/components/Message';

type EmptyStateProps = {
  onClearSearch: VoidFunction;
};

const EmptyState = ({ onClearSearch }: EmptyStateProps) => (
  <Message
    icon={SearchX}
    title="Nothing matches your search"
    text="Try a shorter name, or only the product number."
  >
    <Button text="Show all products" onClick={onClearSearch} />
  </Message>
);

export default EmptyState;
