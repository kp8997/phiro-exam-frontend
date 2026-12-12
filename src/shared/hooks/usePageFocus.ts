import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

const usePageFocus = () => {
  const { pathname } = useLocation();
  const pageRef = useRef<HTMLElement>(null);
  const focusedPathname = useRef(pathname);

  useEffect(() => {
    if (focusedPathname.current === pathname) return;

    focusedPathname.current = pathname;
    pageRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return pageRef;
};

export default usePageFocus;
