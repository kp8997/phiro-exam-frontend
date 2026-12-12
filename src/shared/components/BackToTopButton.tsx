import useIsScrolledDown from '../hooks/useIsScrolledDown';
import glideToTop from '../utils/glideToTop';
import Icon from './Icon';

const BackToTopButton = () => {
  const isScrolledDown = useIsScrolledDown();

  if (!isScrolledDown) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={glideToTop}
      className="fixed right-4 bottom-6 z-10 flex size-12 cursor-pointer items-center justify-center rounded-full bg-text text-surface shadow-lg ring-2 ring-surface transition hover:bg-text-subdued active:scale-90 md:right-6"
    >
      <Icon path="M12 19V5M5 12l7-7 7 7" />
    </button>
  );
};

export default BackToTopButton;
