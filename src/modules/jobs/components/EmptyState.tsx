import { Link } from 'react-router';

import { ROUTES } from '../../../routes/constants';

const EmptyState = () => (
  <div className="py-12 text-center">
    <p className="font-medium">No jobs yet</p>
    <p className="text-text-subdued">Open a product and start a job.</p>
    <Link to={ROUTES.CATALOG} className="mt-4 inline-block py-2 underline">
      Browse the catalog
    </Link>
  </div>
);

export default EmptyState;
