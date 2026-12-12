import { expect, test } from '@playwright/test';

const PRODUCT_URL = '/products/ast_08590';

test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, 'Keyboard only');
});

test('skips the navigation', async ({ page }) => {
  await page.goto(PRODUCT_URL);
  await expect(page.getByAltText('Product at 0°')).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' })
  ).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Back' })).toBeFocused();
});

test('moves the focus to the page that opens', async ({ page }) => {
  await page.goto('/');
  const product = page.getByRole('link', { name: /Stella composition 8590/ });
  await product.focus();
  await page.keyboard.press('Enter');

  await expect(
    page.getByRole('main', { name: 'Stella composition 8590' })
  ).toBeFocused();
});

test('keeps the focus when the search is cleared or reset', async ({
  page,
}) => {
  await page.goto('/?q=1234');
  const search = page.getByRole('searchbox');

  await page.getByRole('button', { name: 'Clear search' }).press('Enter');
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('');

  await search.fill('1234');
  const reset = page.getByRole('button', { name: 'Reset filters' });
  await reset.press('Enter');
  await expect(reset).toBeFocused();
  await expect(reset).toBeDisabled();
});

test('moves the zoomed image with the arrow keys', async ({ page }) => {
  await page.goto(PRODUCT_URL);
  const image = page.getByAltText('Product at 0°');
  await expect(image).toBeVisible();

  await page.getByRole('button', { name: 'Zoom in' }).press('Enter');
  await page.getByRole('application', { name: /arrow keys/ }).focus();
  const { x, y } = (await image.boundingBox())!;

  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');

  await expect
    .poll(async () => Math.round((await image.boundingBox())!.x - x))
    .toBe(-40);
  expect(Math.round((await image.boundingBox())!.y - y)).toBe(-40);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('keeps the focus on an order after it is cancelled', async ({ page }) => {
  await page.goto(PRODUCT_URL);
  await page.getByRole('button', { name: 'Order', exact: true }).press('Enter');
  await expect(page.getByText(/Order received/)).toBeVisible();

  await page.getByRole('link', { name: 'Orders', exact: true }).press('Enter');
  await page.getByRole('button', { name: 'Cancel' }).press('Enter');

  await expect(page.getByText('Your cancellation is confirmed.')).toBeVisible();
  await expect(
    page.getByRole('list', { name: 'Orders' }).getByRole('listitem')
  ).toBeFocused();
});
