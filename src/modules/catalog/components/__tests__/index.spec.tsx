import fetchMock from '@fetch-mock/vitest';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import renderRoute from '../../../../testHelpers/renderRoute';
import { createMockAssets } from '../../../../shared/__mockData__/assets';

const ASSETS_ENDPOINT = 'path:/api/assets';

const mockAssets = (query: Record<string, string>, response: object) =>
  fetchMock.get(ASSETS_ENDPOINT, response, { query });

const SERVER_ERROR = {
  status: 500,
  body: { error: { code: 'internal_error', message: 'Server error' } },
};

describe('Catalog', () => {
  beforeEach(() => {
    fetchMock.mockGlobal();
  });

  afterEach(() => {
    fetchMock.mockRestore();
  });

  it('shows the products with lazy images and links to their detail page', async () => {
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(2), next_cursor: null, total: 2 }
    );
    renderRoute('/');

    const card = await screen.findByRole('link', { name: /Stella poster 1/ });

    expect(screen.getByText('2 products')).toBeVisible();
    expect(card).toHaveAttribute('href', '/products/ast_1');
    expect(within(card).getByRole('presentation')).toHaveAttribute(
      'loading',
      'lazy'
    );
  });

  it('renders only the visible part of a long list', async () => {
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(200), next_cursor: null, total: 200 }
    );
    renderRoute('/');

    await screen.findByText('Stella poster 0');
    const grid = screen.getByRole('list', { name: 'Products' });

    expect(within(grid).getAllByRole('listitem').length).toBeLessThan(50);
  });

  it('loads the next page when the end of the list is near', async () => {
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(5), next_cursor: 'page-2', total: 10 }
    );
    mockAssets(
      { q: '', cursor: 'page-2' },
      { items: createMockAssets(5, 5), next_cursor: null, total: 10 }
    );
    renderRoute('/');

    expect(await screen.findByText('Stella poster 9')).toBeVisible();
    expect(screen.getByText('Stella poster 0')).toBeVisible();
  });

  it('searches by name once the user stops typing', async () => {
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(2), next_cursor: null, total: 2 }
    );
    mockAssets(
      { q: 'poster 1', cursor: '' },
      { items: createMockAssets(1, 1), next_cursor: null, total: 1 }
    );
    const { router } = renderRoute('/');
    await screen.findByText('Stella poster 0');

    await userEvent.type(screen.getByRole('searchbox'), 'poster 1');

    await waitFor(() =>
      expect(screen.queryByText('Stella poster 0')).not.toBeInTheDocument()
    );
    expect(await screen.findByText('Stella poster 1')).toBeVisible();
    expect(router.state.location.search).toBe('?q=poster+1');
    expect(fetchMock.callHistory.calls()).toHaveLength(2);
  });

  it('keeps the current products until the new results arrive', async () => {
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(1), next_cursor: null, total: 1 }
    );
    fetchMock.get(
      ASSETS_ENDPOINT,
      { items: createMockAssets(1, 7), next_cursor: null, total: 1 },
      { query: { q: '7', cursor: '' }, delay: 100 }
    );
    renderRoute('/');
    await screen.findByText('Stella poster 0');

    await userEvent.type(screen.getByRole('searchbox'), '7');
    await waitFor(() => expect(fetchMock.callHistory.calls()).toHaveLength(2));

    expect(screen.getByText('Stella poster 0')).toBeVisible();
    expect(screen.queryByText('Loading products…')).not.toBeInTheDocument();
    expect(await screen.findByText('Stella poster 7')).toBeVisible();
  });

  it('clears a search without results', async () => {
    mockAssets(
      { q: 'chair', cursor: '' },
      { items: [], next_cursor: null, total: 0 }
    );
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(1), next_cursor: null, total: 1 }
    );
    renderRoute('/?q=chair');

    expect(
      await screen.findByText('Nothing matches your search')
    ).toBeVisible();
    await userEvent.click(
      screen.getByRole('button', { name: 'Show all products' })
    );

    expect(await screen.findByText('Stella poster 0')).toBeVisible();
    expect(screen.getByRole('searchbox')).toHaveValue('');
  });

  it('retries after the first page fails', async () => {
    fetchMock.getOnce(ASSETS_ENDPOINT, SERVER_ERROR);
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(1), next_cursor: null, total: 1 }
    );
    renderRoute('/');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the products'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('Stella poster 0')).toBeVisible();
  });

  it('keeps the loaded products when the next page fails', async () => {
    mockAssets(
      { q: '', cursor: '' },
      { items: createMockAssets(5), next_cursor: 'page-2', total: 10 }
    );
    mockAssets({ q: '', cursor: 'page-2' }, SERVER_ERROR);
    renderRoute('/');

    expect(await screen.findByRole('alert')).toBeVisible();
    expect(screen.getByText('Stella poster 0')).toBeVisible();
    expect(fetchMock.callHistory.calls()).toHaveLength(2);
  });
});
