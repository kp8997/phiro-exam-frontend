import { expect, test } from '@playwright/test';

test('loads the catalog from the backend and opens the jobs page', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByText('10,000 products')).toBeVisible();

  await page.getByRole('link', { name: 'Jobs' }).click();
  await expect(page.getByRole('heading', { name: 'Jobs' })).toBeVisible();
});
