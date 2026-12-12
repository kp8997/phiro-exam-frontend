import { expect, test } from '@playwright/test';

test('shows live progress, cancels a job and keeps it on the page', async ({
  page,
}) => {
  await page.goto('/products/ast_08590');
  await expect(
    page.getByRole('heading', { name: 'Stella composition 8590' })
  ).toBeVisible();
  await page.getByRole('button', { name: 'Order', exact: true }).click();
  await expect(page.getByText(/Order received/)).toBeVisible();
  await page.getByRole('link', { name: 'Track your orders' }).click();

  const job = page.getByRole('list', { name: 'Orders' }).getByRole('listitem');
  await expect(job).toContainText('Stella composition 8590');
  await expect(job).toContainText('In progress');
  await expect
    .poll(async () =>
      Number(await job.getByRole('progressbar').getAttribute('aria-valuenow'))
    )
    .toBeGreaterThan(2);

  await job.getByRole('button', { name: 'Cancel' }).click();
  await expect(job).toContainText('Your cancellation is confirmed.');
  await expect(job).toContainText('Cancelled');

  await page.reload();
  await expect(job).toContainText('Cancelled');
});
