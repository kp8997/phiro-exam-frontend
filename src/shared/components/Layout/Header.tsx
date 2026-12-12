import { LayoutGrid, Package } from 'lucide-react';
import { Link, NavLink } from 'react-router';

import { ROUTES } from '../../../routes/constants';

const NAV_ITEMS = [
  { to: ROUTES.CATALOG, text: 'Catalog', icon: LayoutGrid },
  { to: ROUTES.JOBS, text: 'Orders', icon: Package },
];

const Header = () => (
  <header className="border-b border-border bg-surface">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
      <Link
        to={ROUTES.CATALOG}
        viewTransition
        className="flex items-center gap-2.5 font-heading text-2xl font-semibold text-accent"
      >
        <img src="/favicon.svg" alt="" className="size-8" />
        Phiro
      </Link>
      <nav
        aria-label="Main"
        className="flex rounded-full border border-border bg-background p-0.5"
      >
        {NAV_ITEMS.map(({ to, text, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            viewTransition
            className="relative rounded-full text-text-subdued transition-colors hover:text-text aria-[current=page]:text-surface"
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-accent [view-transition-name:nav-pill]" />
                )}
                <span
                  className="relative flex h-11 items-center gap-2 px-4 text-sm font-medium sm:text-base"
                  style={{ viewTransitionName: `nav-${text}` }}
                >
                  <Icon aria-hidden="true" className="hidden size-4 sm:block" />
                  {text}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
);

export default Header;
