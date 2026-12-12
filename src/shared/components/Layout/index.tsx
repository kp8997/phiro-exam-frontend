import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';

import Header from './Header';

const Layout = () => (
  <div className="flex min-h-dvh flex-col">
    <Header />
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-8">
      <Suspense fallback={<p role="status">Loading…</p>}>
        <Outlet />
      </Suspense>
    </main>
    <ScrollRestoration />
  </div>
);

export default Layout;
