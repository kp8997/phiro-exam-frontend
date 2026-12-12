import fetchMock from '@fetch-mock/vitest';
import { screen } from '@testing-library/react';

import Catalog from '..';
import renderWithProviders from '../../../../testHelpers/renderWithProviders';

const ASSETS_ENDPOINT = 'path:/api/assets';

describe('Catalog', () => {
  beforeEach(() => {
    fetchMock.mockGlobal();
  });

  afterEach(() => {
    fetchMock.mockRestore();
  });

  it('shows the number of products', async () => {
    fetchMock.get(ASSETS_ENDPOINT, {
      items: [],
      next_cursor: null,
      total: 10000,
    });
    renderWithProviders(<Catalog />);

    expect(screen.getByRole('status')).toBeVisible();
    expect(await screen.findByText('10,000 products')).toBeVisible();
  });

  it('shows the API error', async () => {
    fetchMock.get(ASSETS_ENDPOINT, {
      status: 500,
      body: { error: { code: 'internal_error', message: 'Server error' } },
    });
    renderWithProviders(<Catalog />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Server error');
  });
});
