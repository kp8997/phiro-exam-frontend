import fetchMock from '@fetch-mock/vitest';
import { screen } from '@testing-library/react';

import renderRoute from '../../testHelpers/renderRoute';

describe('appRoutes', () => {
  beforeEach(() => {
    fetchMock
      .mockGlobal()
      .get('path:/api/assets', { items: [], next_cursor: null, total: 0 })
      .get('path:/api/products/ast_00042/frames', 500);
  });

  afterEach(() => {
    fetchMock.mockRestore();
  });

  it.each([
    { path: '/', heading: 'Catalog' },
    { path: '/products/ast_00042', heading: 'ast_00042' },
    { path: '/jobs', heading: 'Orders' },
    { path: '/unknown', heading: 'We couldn’t find this page' },
  ])('renders $heading at $path', async ({ path, heading }) => {
    renderRoute(path);

    expect(await screen.findByRole('heading', { name: heading })).toBeVisible();
  });
});
