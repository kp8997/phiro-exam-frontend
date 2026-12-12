import { ArrowUp } from 'lucide-react';

import useIsScrolledDown from '../hooks/useIsScrolledDown';
import glideToTop from '../utils/glideToTop';

const BackToTopButton = () => {
  const isScrolledDown = useIsScrolledDown();

  if (!isScrolledDown) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={glideToTop}
      className="appear fixed right-4 bottom-6 z-10 flex size-12 cursor-pointer items-center justify-center rounded-full bg-accent text-surface shadow-lg ring-2 ring-surface hover:bg-accent-hover active:scale-90 md:right-6"
    >
      <ArrowUp aria-hidden="true" className="size-6" />
    </button>
  );
};

export default BackToTopButton;
