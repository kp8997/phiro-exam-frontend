import fetchMock from '@fetch-mock/vitest';
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { createMockAssets } from '../../../../shared/__mockData__/assets';
import { getSavedJobs } from '../../../../shared/utils/jobStorage';
import renderRoute from '../../../../testHelpers/renderRoute';

const PRODUCT_ROUTE = '/products/ast_1234';
const FRAMES_ENDPOINT = 'path:/api/products/ast_1234/frames';

const frames = Array.from({ length: 36 }, (_, index) => ({
  index,
  angle: index * 10,
  url: `/img/frames/ast_1234/${index}.png`,
  width: 1920,
  height: 1920,
}));

class LoadedImage extends EventTarget {
  set src(_url: string) {
    queueMicrotask(() => this.dispatchEvent(new Event('load')));
  }

  removeAttribute() {}
}

const requestedImages: ManualImage[] = [];

class ManualImage extends EventTarget {
  url = '';

  set src(url: string) {
    this.url = url;
    requestedImages.push(this);
  }

  removeAttribute() {}
}

const loadNextImage = () =>
  act(async () => {
    requestedImages.at(-1)!.dispatchEvent(new Event('load'));
  });

describe('ProductDetail', () => {
  beforeEach(() => {
    fetchMock
      .mockGlobal()
      .get(
        'path:/api/assets',
        { items: createMockAssets(1, 1234), next_cursor: null, total: 1 },
        { query: { q: '1234' } }
      )
      .get(
        'path:/api/assets',
        { items: createMockAssets(7, 1230), next_cursor: null, total: 7 },
        { query: { project: 'Nordic Loft' } }
      );
  });

  afterEach(() => {
    fetchMock.mockRestore();
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  describe('when the product exists', () => {
    beforeEach(() => {
      fetchMock.get(FRAMES_ENDPOINT, { product_id: 'ast_1234', frames });
    });

    it('shows the product information', async () => {
      renderRoute(PRODUCT_ROUTE);

      expect(
        await screen.findByRole('heading', { name: 'Stella poster 1234' })
      ).toBeVisible();
      expect(screen.getByRole('link', { name: 'Nordic Loft' })).toHaveAttribute(
        'href',
        '/?project=Nordic+Loft'
      );
    });

    it('rotates the product with the slider', async () => {
      vi.stubGlobal('Image', LoadedImage);
      renderRoute(PRODUCT_ROUTE);
      fireEvent.load(await screen.findByAltText('Product at 0°'));
      await waitFor(() =>
        expect(screen.getByText('Preparing the 360° view')).not.toBeVisible()
      );

      expect(screen.getByText('Drag to see every side')).toBeVisible();

      fireEvent.change(screen.getByRole('slider', { name: 'Rotate product' }), {
        target: { value: '9' },
      });

      expect(screen.getByAltText('Product at 90°')).toHaveAttribute(
        'src',
        '/img/frames/ast_1234/9.png'
      );
      expect(screen.getByText('Drag to see every side')).not.toBeVisible();
    });

    it('loads the four sides one by one and rotates from the second', async () => {
      requestedImages.length = 0;
      vi.stubGlobal('Image', ManualImage);
      renderRoute(PRODUCT_ROUTE);
      fireEvent.load(await screen.findByAltText('Product at 0°'));
      const slider = screen.getByRole('slider', { name: 'Rotate product' });

      await loadNextImage();
      expect(slider).toBeDisabled();
      expect(screen.getByText('1 of 36')).toBeVisible();
      expect(requestedImages.map(({ url }) => url)).toEqual([
        '/img/frames/ast_1234/0.png',
        '/img/frames/ast_1234/9.png',
      ]);

      await loadNextImage();
      expect(slider).toBeEnabled();

      fireEvent.change(slider, { target: { value: '14' } });
      expect(screen.getByAltText('Product at 90°')).toBeVisible();
      expect(slider).toHaveAttribute('aria-valuetext', '90°');

      await loadNextImage();
      expect(requestedImages).toHaveLength(4);
      await loadNextImage();
      expect(requestedImages).toHaveLength(36);
    });

    it('rotates automatically until the user takes over', async () => {
      vi.stubGlobal('Image', LoadedImage);
      renderRoute(PRODUCT_ROUTE);
      fireEvent.load(await screen.findByAltText('Product at 0°'));
      const playButton = screen.getByRole('button', {
        name: 'Rotate automatically',
      });
      await waitFor(() =>
        expect(playButton).toHaveAttribute('aria-disabled', 'false')
      );

      await userEvent.click(playButton);
      expect(await screen.findByAltText('Product at 20°')).toBeVisible();

      fireEvent.change(screen.getByRole('slider', { name: 'Rotate product' }), {
        target: { value: '9' },
      });
      expect(
        screen.getByRole('button', { name: 'Rotate automatically' })
      ).toBeVisible();
      expect(screen.getByAltText('Product at 90°')).toBeVisible();
    });

    it('shows other products of the same project', async () => {
      renderRoute(PRODUCT_ROUTE);

      const section = await screen.findByRole('region', {
        name: 'More from Nordic Loft',
      });

      expect(
        await within(section).findByRole('link', { name: /Stella poster 1230/ })
      ).toHaveAttribute('href', '/products/ast_1230');
      expect(
        within(section).queryByRole('link', { name: /Stella poster 1234/ })
      ).not.toBeInTheDocument();
      expect(
        within(section).getByRole('link', { name: 'View all' })
      ).toHaveAttribute('href', '/?project=Nordic+Loft');
    });

    it('zooms between the minimum and maximum scale', async () => {
      renderRoute(PRODUCT_ROUTE);
      const zoomIn = await screen.findByRole('button', { name: 'Zoom in' });
      const zoomOut = screen.getByRole('button', { name: 'Zoom out' });
      expect(zoomOut).toHaveAttribute('aria-disabled', 'true');

      await userEvent.click(zoomIn);
      await userEvent.click(zoomIn);
      await userEvent.click(zoomIn);

      expect(zoomIn).toHaveAttribute('aria-disabled', 'true');
      expect(zoomIn).toHaveFocus();
      expect(screen.getByText('4×')).toBeVisible();
      expect(screen.getByText('0°')).toBeVisible();
      expect(zoomOut).toHaveAttribute('aria-disabled', 'false');
    });

    it('disables the button until the backend accepts the job', async () => {
      fetchMock.post(
        'path:/api/jobs',
        { status: 202, body: { job_id: 'job_42' } },
        { delay: 50 }
      );
      renderRoute(PRODUCT_ROUTE);
      await screen.findByRole('heading', { name: 'Stella poster 1234' });

      await userEvent.click(screen.getByRole('button', { name: 'Order' }));
      expect(
        screen.getByRole('button', { name: 'Sending your order…' })
      ).toBeDisabled();

      expect(await screen.findByText('job_42')).toBeVisible();
      expect(screen.getByRole('button', { name: 'Order' })).toBeEnabled();
      expect(fetchMock).toHavePosted('path:/api/jobs', {
        body: { label: 'Stella poster 1234' },
      });
      expect(getSavedJobs()).toMatchObject([
        {
          job_id: 'job_42',
          productId: 'ast_1234',
          productImageUrl: '/img/assets/ast_1234.png',
          status: 'queued',
        },
      ]);
    });

    it('lets the user try again when the job does not start', async () => {
      fetchMock.post('path:/api/jobs', {
        status: 500,
        body: { error: { code: 'internal_error', message: 'Server error' } },
      });
      renderRoute(PRODUCT_ROUTE);

      await userEvent.click(
        await screen.findByRole('button', { name: 'Order' })
      );

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Your order didn’t go through'
      );
      expect(screen.getByRole('button', { name: 'Order' })).toBeEnabled();
    });

    it('explains the order on hover', async () => {
      renderRoute(PRODUCT_ROUTE);
      const infoButton = await screen.findByRole('button', {
        name: 'What happens when I order?',
      });
      expect(screen.getByText(/simulated long job/)).not.toBeVisible();

      await userEvent.hover(infoButton);
      expect(screen.getByText(/simulated long job/)).toBeVisible();

      await userEvent.unhover(infoButton);
      expect(screen.getByText(/simulated long job/)).not.toBeVisible();
    });

    it('links to the job status page', async () => {
      renderRoute(PRODUCT_ROUTE);

      expect(
        await screen.findByRole('link', { name: 'Track your orders' })
      ).toHaveAttribute('href', '/jobs');
    });
  });

  it('shows the not found page for an unknown product', async () => {
    fetchMock.get(FRAMES_ENDPOINT, {
      status: 404,
      body: { error: { code: 'not_found', message: 'Not found' } },
    });
    renderRoute(PRODUCT_ROUTE);

    expect(await screen.findByText('We couldn’t find this page')).toBeVisible();
  });

  it('reuses the product that the catalog already loaded', async () => {
    fetchMock.get(FRAMES_ENDPOINT, { product_id: 'ast_1234', frames });
    const { router } = renderRoute('/?q=1234');
    await screen.findByText('Stella poster 1234');
    fetchMock.clearHistory();

    await act(() => router.navigate(PRODUCT_ROUTE));

    expect(
      screen.getByRole('heading', { name: 'Stella poster 1234' })
    ).toBeVisible();
    expect(fetchMock).not.toHaveFetched('path:/api/assets', {
      query: { q: '1234' },
    });

    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(router.state.location.search).toBe('?q=1234');
  });

  it('goes back to the catalog when the product was opened directly', async () => {
    fetchMock.get(FRAMES_ENDPOINT, { product_id: 'ast_1234', frames });
    renderRoute(PRODUCT_ROUTE);

    expect(await screen.findByRole('link', { name: 'Back' })).toHaveAttribute(
      'href',
      '/'
    );
  });
});
