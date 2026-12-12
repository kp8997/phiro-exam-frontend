import { useEffect, useState } from 'react';

const getIsScrolledDown = () => window.scrollY > window.innerHeight;

const useIsScrolledDown = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(getIsScrolledDown);

  useEffect(() => {
    const updateIsScrolledDown = () => setIsScrolledDown(getIsScrolledDown());

    window.addEventListener('scroll', updateIsScrolledDown, { passive: true });

    return () => window.removeEventListener('scroll', updateIsScrolledDown);
  }, []);

  return isScrolledDown;
};

export default useIsScrolledDown;
