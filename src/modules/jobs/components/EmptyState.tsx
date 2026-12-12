import { Package } from 'lucide-react';

import { ROUTES } from '../../../routes/constants';
import LinkButton from '../../../shared/components/Button/LinkButton';
import Message from '../../../shared/components/Message';

const EmptyState = () => (
  <Message
    icon={Package}
    title="No orders yet"
    text="Open a product and order it. Its progress will appear here."
  >
    <LinkButton
      text="Browse the catalog"
      to={ROUTES.CATALOG}
      intent="primary"
    />
  </Message>
);

export default EmptyState;
