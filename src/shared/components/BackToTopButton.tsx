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
      className="fixed right-4 bottom-6 z-10 flex size-12 cursor-pointer items-center justify-center rounded-full bg-text text-surface shadow-lg ring-2 ring-surface transition hover:bg-text-subdued active:scale-90 md:right-6"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
};

export default BackToTopButton;
