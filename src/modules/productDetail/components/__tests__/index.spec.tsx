import fetchMock from '@fetch-mock/vitest';
import { fireEvent, screen } from '@testing-library/react';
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

describe('ProductDetail', () => {
  beforeEach(() => {
    fetchMock
      .mockGlobal()
      .get(
        'path:/api/assets',
        { items: createMockAssets(1, 1234), next_cursor: null, total: 1 },
        { query: { q: '1234' } }
      );
  });

  afterEach(() => {
    fetchMock.mockRestore();
    localStorage.clear();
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
      expect(screen.getByText('Nordic Loft')).toBeVisible();
    });

    it('rotates the product with the slider', async () => {
      renderRoute(PRODUCT_ROUTE);
      expect(await screen.findByAltText('Product at 0°')).toBeVisible();

      fireEvent.change(screen.getByRole('slider', { name: 'Rotate product' }), {
        target: { value: '9' },
      });

      expect(screen.getByAltText('Product at 90°')).toHaveAttribute(
        'src',
        '/img/frames/ast_1234/9.png'
      );
    });

    it('zooms between the minimum and maximum scale', async () => {
      renderRoute(PRODUCT_ROUTE);
      const zoomIn = await screen.findByRole('button', { name: 'Zoom in' });
      const zoomOut = screen.getByRole('button', { name: 'Zoom out' });
      expect(zoomOut).toBeDisabled();

      await userEvent.click(zoomIn);
      await userEvent.click(zoomIn);
      await userEvent.click(zoomIn);

      expect(zoomIn).toBeDisabled();
      expect(zoomOut).toBeEnabled();
    });

    it('disables the button until the backend accepts the job', async () => {
      fetchMock.post(
        'path:/api/jobs',
        { status: 202, body: { job_id: 'job_42' } },
        { delay: 50 }
      );
      renderRoute(PRODUCT_ROUTE);
      await screen.findByRole('heading', { name: 'Stella poster 1234' });

      await userEvent.click(screen.getByRole('button', { name: 'Start job' }));
      expect(
        screen.getByRole('button', { name: 'Sending request…' })
      ).toBeDisabled();

      expect(await screen.findByText('job_42')).toBeVisible();
      expect(screen.getByRole('button', { name: 'Start job' })).toBeEnabled();
      expect(fetchMock).toHavePosted('path:/api/jobs', {
        body: { label: 'Stella poster 1234' },
      });
      expect(getSavedJobs()).toMatchObject([
        { job_id: 'job_42', productId: 'ast_1234', status: 'queued' },
      ]);
    });

    it('lets the user try again when the job does not start', async () => {
      fetchMock.post('path:/api/jobs', {
        status: 500,
        body: { error: { code: 'internal_error', message: 'Server error' } },
      });
      renderRoute(PRODUCT_ROUTE);

      await userEvent.click(
        await screen.findByRole('button', { name: 'Start job' })
      );

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Server error'
      );
      expect(screen.getByRole('button', { name: 'Start job' })).toBeEnabled();
    });

    it('links to the job status page', async () => {
      renderRoute(PRODUCT_ROUTE);

      expect(
        await screen.findByRole('link', { name: 'View job status' })
      ).toHaveAttribute('href', '/jobs');
    });
  });

  it('shows the not found page for an unknown product', async () => {
    fetchMock.get(FRAMES_ENDPOINT, {
      status: 404,
      body: { error: { code: 'not_found', message: 'Not found' } },
    });
    renderRoute(PRODUCT_ROUTE);

    expect(
      await screen.findByRole('heading', { name: 'Page not found' })
    ).toBeVisible();
  });
});
