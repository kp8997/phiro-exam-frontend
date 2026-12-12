import { Link, NavLink } from 'react-router';

import { ROUTES } from '../../../routes/constants';

const NAV_ITEMS = [
  { to: ROUTES.CATALOG, text: 'Catalog' },
  { to: ROUTES.JOBS, text: 'Orders' },
];

const Header = () => (
  <header className="border-b border-border bg-surface">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
      <Link
        to={ROUTES.CATALOG}
        viewTransition
        className="font-heading text-2xl font-semibold text-accent"
      >
        Phiro
      </Link>
      <nav aria-label="Main" className="-mr-3 flex gap-2">
        {NAV_ITEMS.map(({ to, text }) => (
          <NavLink
            key={to}
            to={to}
            end
            viewTransition
            className="px-3 py-3 text-text-subdued decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-text aria-[current=page]:font-medium aria-[current=page]:text-text aria-[current=page]:underline"
          >
            {text}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
);

export default Header;
