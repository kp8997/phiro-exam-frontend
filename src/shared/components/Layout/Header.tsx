import { Link, NavLink } from 'react-router';

import { ROUTES } from '../../../routes/constants';

const NAV_ITEMS = [
  { to: ROUTES.CATALOG, text: 'Catalog' },
  { to: ROUTES.JOBS, text: 'Jobs' },
];

const Header = () => (
  <header className="border-b border-border bg-surface">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
      <Link to={ROUTES.CATALOG} className="text-lg font-semibold">
        Phiro
      </Link>
      <nav aria-label="Main" className="flex gap-2">
        {NAV_ITEMS.map(({ to, text }) => (
          <NavLink
            key={to}
            to={to}
            end
            className="px-3 py-3 text-text-subdued hover:text-text aria-[current=page]:font-medium aria-[current=page]:text-text"
          >
            {text}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
);

export default Header;
