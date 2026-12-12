import { Armchair } from 'lucide-react';

import { ROUTES } from '../../routes/constants';
import LinkButton from './Button/LinkButton';
import Message from './Message';

const NotFound = () => (
  <Message
    icon={Armchair}
    title="We couldn’t find this page"
    text="It may have moved, or the link may be incomplete."
  >
    <LinkButton text="Browse the catalog" to={ROUTES.CATALOG} />
  </Message>
);

export default NotFound;
