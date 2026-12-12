import { expect, test } from '@playwright/test';

const PRODUCT_COUNT = '10,000 products';

test('shows at least 10 products on a desktop screen', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Desktop requirement');
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/');
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();

  const cards = page.getByRole('list', { name: 'Products' }).getByRole('link');
  for (let index = 0; index < 10; index += 1) {
    await expect(cards.nth(index)).toBeInViewport({ ratio: 1 });
  }
});

test('loads more products while scrolling and keeps the page light', async ({
  page,
}) => {
  await page.goto('/');
  const grid = page.getByRole('list', { name: 'Products' });
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();
  const firstHeight = (await grid.boundingBox())!.height;

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect
    .poll(async () => (await grid.boundingBox())!.height)
    .toBeGreaterThan(firstHeight);

  expect(await grid.getByRole('listitem').count()).toBeLessThan(100);
});

test('finds a product, opens it and comes back to the same search', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('searchbox').fill('8590');
  await expect(page.getByText('1 product', { exact: true })).toBeVisible();

  await page.getByRole('link', { name: /Stella composition 8590/ }).click();
  await expect(page).toHaveURL('/products/ast_08590');

  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('8590');
});

test('restores the scroll position when coming back', async ({ page }) => {
  await page.goto('/');
  const grid = page.getByRole('list', { name: 'Products' });
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 2400));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(2400);
  await expect(grid.getByRole('link').first()).not.toBeInViewport();

  await page.mouse.click(100, 400);
  await expect(page.getByTestId('product-viewer')).toBeInViewport();
  await page.goBack();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(2400);
});

test('goes back to the top of a long list', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();
  const button = page.getByRole('button', { name: 'Back to top' });
  await expect(button).toBeHidden();

  await page.evaluate(() => window.scrollTo(0, 3000));
  await button.click();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(button).toBeHidden();
});

test('calls the API once when the page opens', async ({ page }) => {
  let requestCount = 0;
  await page.route('**/api/assets?*', route => {
    requestCount += 1;

    return route.fulfill({ json: { items: [], next_cursor: null, total: 0 } });
  });

  await page.goto('/');
  await expect(page.getByText('0 products')).toBeVisible();
  await page.waitForTimeout(500);

  expect(requestCount).toBe(1);
});

test('waits calmly for the rate limit, then continues', async ({ page }) => {
  const notice = page.getByText(/We’ll continue automatically/);
  await page.goto('/');
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();
  const grid = page.getByRole('list', { name: 'Products' });
  const firstHeight = (await grid.boundingBox())!.height;

  await page.route('**/api/assets?*', route =>
    route.fulfill({ status: 429, headers: { 'Retry-After': '1' } })
  );
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(notice).toBeVisible();
  await expect(page.getByRole('alert')).toBeHidden();

  await page.unroute('**/api/assets?*');
  await expect(notice).toBeHidden();
  await expect
    .poll(async () => (await grid.boundingBox())!.height)
    .toBeGreaterThan(firstHeight);
});

test('filters by status and project, and keeps both after a reload', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('combobox', { name: 'Status' }).selectOption('Approved');
  await expect(page.getByText('4,557 products')).toBeVisible();

  await page
    .getByRole('combobox', { name: 'Project' })
    .selectOption('Nordic Loft');
  await expect(page.getByText('407 products')).toBeVisible();

  await page.reload();
  await expect(page.getByText('407 products')).toBeVisible();

  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();
});

test('continues after the connection is lost', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.getByText(PRODUCT_COUNT)).toBeVisible();

  await context.setOffline(true);
  await expect(page.getByText(/You’re offline/)).toBeVisible();
  await page.getByRole('combobox', { name: 'Status' }).selectOption('Draft');

  await context.setOffline(false);
  await expect(page.getByText('1,916 products')).toBeVisible();
  await expect(page.getByText(/You’re offline/)).toBeHidden();
});
