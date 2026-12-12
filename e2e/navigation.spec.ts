import { expect, test } from '@playwright/test';

test('loads the catalog from the backend and opens the orders page', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByText('10,000 products')).toBeVisible();

  await page.getByRole('link', { name: 'Orders' }).click();
  await expect(
    page.getByRole('heading', { name: 'Orders', exact: true })
  ).toBeVisible();
});
