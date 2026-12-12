import { Link } from 'react-router';

import { ROUTES } from '../../routes/constants';

const NotFound = () => (
  <>
    <h1 className="text-2xl font-semibold">Page not found</h1>
    <Link to={ROUTES.CATALOG} className="mt-4 inline-block underline">
      Back to catalog
    </Link>
  </>
);

export default NotFound;
