import { expect, test, type Page } from '@playwright/test';

const PRODUCT_URL = '/products/ast_08590';

type Point = { x: number; y: number };

const getViewer = (page: Page) => page.getByTestId('product-viewer');

const getViewerCenter = async (page: Page) => {
  const { x, y, width, height } = (await getViewer(page).boundingBox())!;

  return { x: x + width / 2, y: y + height / 2 };
};

const touchMove = async (page: Page, fingers: { from: Point; to: Point }[]) => {
  const client = await page.context().newCDPSession(page);
  const steps = 10;

  await client.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: fingers.map(({ from }, id) => ({ ...from, id })),
  });
  for (let step = 1; step <= steps; step += 1) {
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: fingers.map(({ from, to }, id) => ({
        x: from.x + ((to.x - from.x) * step) / steps,
        y: from.y + ((to.y - from.y) * step) / steps,
        id,
      })),
    });
  }
  await client.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  });
};

test.beforeEach(async ({ page }) => {
  await page.goto(PRODUCT_URL);
  await expect(page.getByAltText('Product at 0°')).toBeVisible();
});

test('loads all 36 angles', async ({ page }) => {
  await expect(page.getByText(/Preparing the 360° view/)).toBeHidden({
    timeout: 20_000,
  });

  const slider = page.getByRole('slider', { name: 'Rotate product' });
  for (let index = 0; index < 36; index += 1) {
    await slider.fill(String(index));
    const image = page.getByAltText(`Product at ${index * 10}°`, {
      exact: true,
    });
    await expect(image).toBeVisible();
    expect(
      await image.evaluate((element: HTMLImageElement) => element.naturalWidth)
    ).toBe(1920);
  }
});

test('rotates with the mouse', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Mouse only');
  const { x, y } = await getViewerCenter(page);

  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 108, y, { steps: 10 });
  await page.mouse.up();

  await expect(page.getByAltText('Product at 90°')).toBeVisible();
});

test('rotates with one finger', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Touch only');
  const { x, y } = await getViewerCenter(page);

  await touchMove(page, [{ from: { x, y }, to: { x: x - 108, y } }]);

  await expect(page.getByAltText('Product at 0°')).toBeHidden();
});

test('scrolls the page with a vertical swipe', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Touch only');
  const { x, y } = await getViewerCenter(page);

  await touchMove(page, [{ from: { x, y }, to: { x, y: y - 150 } }]);

  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
  await expect(page.getByAltText('Product at 0°')).toBeAttached();
});

const PINCH_DIRECTIONS = [
  { name: 'horizontal', dx: 1, dy: 0 },
  { name: 'vertical', dx: 0, dy: 1 },
];

PINCH_DIRECTIONS.forEach(({ name, dx, dy }) => {
  test(`zooms with a ${name} pinch, then moves`, async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Touch only');
    const { x, y } = await getViewerCenter(page);

    await touchMove(page, [
      {
        from: { x: x - 30 * dx, y: y - 30 * dy },
        to: { x: x - 90 * dx, y: y - 90 * dy },
      },
      {
        from: { x: x + 30 * dx, y: y + 30 * dy },
        to: { x: x + 90 * dx, y: y + 90 * dy },
      },
    ]);
    await expect(page.getByRole('button', { name: 'Zoom out' })).toBeEnabled();

    const image = page.getByAltText('Product at 0°');
    const zoomedBox = (await image.boundingBox())!;
    await touchMove(page, [{ from: { x, y }, to: { x: x + 60, y: y + 60 } }]);

    const movedBox = (await image.boundingBox())!;
    expect(movedBox.x).toBeGreaterThan(zoomedBox.x);
    expect(movedBox.y).toBeGreaterThan(zoomedBox.y);
  });
});

test('orders a product and opens the orders page', async ({ page }) => {
  await page.getByRole('button', { name: 'Order', exact: true }).click();
  await expect(page.getByText(/Order received/)).toBeVisible();

  await page.getByRole('link', { name: 'Track your orders' }).click();
  await expect(page).toHaveURL('/jobs');
});

test('rotates automatically and stops when the user drags', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Mouse only');
  await page.getByRole('button', { name: 'Rotate automatically' }).click();
  await expect(page.getByAltText('Product at 90°')).toBeVisible();

  const { x, y } = await getViewerCenter(page);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 24, y, { steps: 4 });
  await page.mouse.up();

  await expect(
    page.getByRole('button', { name: 'Rotate automatically' })
  ).toBeVisible();
});

test('opens another product of the same project', async ({ page }) => {
  const section = page.getByRole('region', { name: 'More from Linden Park' });
  await section.getByRole('listitem').first().getByRole('link').click();

  await expect(page).not.toHaveURL(PRODUCT_URL);
  await expect(page.getByText('Linden Park').first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('explains a slow connection and waits before it lets the user rotate', async ({
  page,
}) => {
  await page.route(/frames\/ast_08590\/(?!0\.png)/, () => {});
  await page.reload();

  await expect(page.getByText(/^Slow connection/)).toBeVisible();
  await expect(page.getByRole('slider')).toBeDisabled();
  await expect(
    page.getByRole('button', { name: 'Order', exact: true })
  ).toBeEnabled();
});
