import { expect, test } from '@playwright/test';

test('shows at least 10 products on a desktop screen', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Desktop requirement');
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/');
  await expect(page.getByText('10,000 products')).toBeVisible();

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
  await expect(grid).toBeVisible();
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

  await page.goBack();
  await expect(page.getByRole('searchbox')).toHaveValue('8590');
});

test('restores the scroll position when coming back', async ({ page }) => {
  await page.goto('/');
  const grid = page.getByRole('list', { name: 'Products' });
  await expect(grid).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 2400));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(2400);
  await expect(grid.getByRole('link').first()).not.toBeInViewport();

  await page.mouse.click(100, 400);
  await expect(
    page.getByRole('heading', { name: 'Product detail' })
  ).toBeInViewport();
  await page.goBack();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(2400);
});

test('goes back to the top of a long list', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('list', { name: 'Products' })).toBeVisible();
  const button = page.getByRole('button', { name: 'Back to top' });
  await expect(button).toBeHidden();

  await page.evaluate(() => window.scrollTo(0, 3000));
  await button.click();

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(button).toBeHidden();
});
