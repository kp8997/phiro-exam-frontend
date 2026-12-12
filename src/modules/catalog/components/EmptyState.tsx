import { SearchX } from 'lucide-react';

import Button from '../../../shared/components/Button';
import Message from '../../../shared/components/Message';

type EmptyStateProps = {
  canSearchWider: boolean;
  onSearchWider: VoidFunction;
  onReset: VoidFunction;
};

const EmptyState = ({
  canSearchWider,
  onSearchWider,
  onReset,
}: EmptyStateProps) =>
  canSearchWider ? (
    <Message
      icon={SearchX}
      title="Nothing matches these filters"
      text="The product may have another status or belong to another project."
    >
      <Button text="Search the whole catalog" onClick={onSearchWider} />
    </Message>
  ) : (
    <Message
      icon={SearchX}
      title="Nothing matches your search"
      text="Try a shorter name, or only the product number."
    >
      <Button text="Reset search" onClick={onReset} />
    </Message>
  );

export default EmptyState;
