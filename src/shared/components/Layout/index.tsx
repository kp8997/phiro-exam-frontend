import { Outlet, ScrollRestoration } from 'react-router';

import Header from './Header';
import ConnectionNotice from './ConnectionNotice';

const Layout = () => (
  <div className="flex min-h-dvh flex-col">
    <Header />
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-8">
      <Outlet />
    </main>
    <ConnectionNotice />
    <ScrollRestoration />
  </div>
);

export default Layout;
