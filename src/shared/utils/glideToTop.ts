const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const glideToTop = () => {
  const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;

  window.scrollTo({ top: window.innerHeight });
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
};

export default glideToTop;
