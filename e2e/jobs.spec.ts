import { expect, test } from '@playwright/test';

test('shows live progress, cancels a job and keeps it on the page', async ({
  page,
}) => {
  await page.goto('/products/ast_08590');
  await expect(
    page.getByRole('heading', { name: 'Stella composition 8590' })
  ).toBeVisible();
  await page.getByRole('button', { name: 'Start job' }).click();
  await expect(page.getByText(/Request received/)).toBeVisible();
  await page.getByRole('link', { name: 'View job status' }).click();

  const job = page.getByRole('list', { name: 'Jobs' }).getByRole('listitem');
  await expect(job).toContainText('Stella composition 8590');
  await expect(job).toContainText('In progress');
  await expect
    .poll(async () =>
      Number(await job.getByRole('progressbar').getAttribute('aria-valuenow'))
    )
    .toBeGreaterThan(2);

  await job.getByRole('button', { name: 'Cancel job' }).click();
  await expect(job).toContainText('Cancel request received');
  await expect(job).toContainText('Cancelled');

  await page.reload();
  await expect(job).toContainText('Cancelled');
});
