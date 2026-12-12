import fetchMock from '@fetch-mock/vitest';
import { screen } from '@testing-library/react';

import AppRoutes from '..';
import renderWithProviders from '../../testHelpers/renderWithProviders';

describe('AppRoutes', () => {
  beforeEach(() => {
    fetchMock.mockGlobal().get('path:/api/assets', {
      items: [],
      next_cursor: null,
      total: 0,
    });
  });

  afterEach(() => {
    fetchMock.mockRestore();
  });

  it.each([
    { path: '/', heading: 'Catalog' },
    { path: '/products/ast_00042', heading: 'Product detail' },
    { path: '/jobs', heading: 'Jobs' },
    { path: '/unknown', heading: 'Page not found' },
  ])('renders $heading at $path', async ({ path, heading }) => {
    renderWithProviders(<AppRoutes />, { initialRoute: path });

    expect(await screen.findByRole('heading', { name: heading })).toBeVisible();
  });
});
