import { Outlet, ScrollRestoration } from 'react-router';

import { PAGE_TITLE_ID } from '../../constants/pageTitle';
import usePageFocus from '../../hooks/usePageFocus';
import Header from './Header';
import ConnectionNotice from './ConnectionNotice';
import SkipLink from './SkipLink';

const Layout = () => {
  const pageRef = usePageFocus();

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink targetRef={pageRef} />
      <Header />
      <main
        ref={pageRef}
        id="main"
        tabIndex={-1}
        aria-labelledby={PAGE_TITLE_ID}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-none md:px-8"
      >
        <Outlet />
      </main>
      <ConnectionNotice />
      <ScrollRestoration />
    </div>
  );
};

export default Layout;
