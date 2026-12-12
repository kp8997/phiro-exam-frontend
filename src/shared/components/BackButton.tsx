import { ArrowLeft } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router';

import { ROUTES } from '../../routes/constants';

const FIRST_LOCATION_KEY = 'default';
const CLASSES =
  '-mt-2 mb-2 inline-flex min-h-11 cursor-pointer items-center gap-2 text-text-subdued transition-colors hover:text-text';

const BackButton = () => {
  const navigate = useNavigate();
  const { key } = useLocation();

  const content = (
    <>
      <ArrowLeft aria-hidden="true" className="size-4" />
      Back
    </>
  );

  if (key === FIRST_LOCATION_KEY) {
    return (
      <Link to={ROUTES.CATALOG} viewTransition className={CLASSES}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => navigate(-1)} className={CLASSES}>
      {content}
    </button>
  );
};

export default BackButton;
