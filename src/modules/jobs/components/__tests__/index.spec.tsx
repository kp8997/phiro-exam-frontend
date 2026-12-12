import fetchMock from '@fetch-mock/vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import type { Job } from '../../../../shared/types/jobs';
import { addJob, getSavedJobs } from '../../../../shared/utils/jobStorage';
import renderRoute from '../../../../testHelpers/renderRoute';

const JOB_ENDPOINT = 'path:/api/jobs/job_1';
const CANCEL_ENDPOINT = 'path:/api/jobs/job_1/cancel';

const mockJob: Job = {
  job_id: 'job_1',
  productId: 'ast_1',
  productName: 'Stella poster 1',
  status: 'queued',
  progress: 0,
  created_at: '2026-03-14T08:21:00Z',
  error: null,
};

const createResponse = (changes: Partial<Job>) => ({
  job_id: 'job_1',
  status: 'running',
  progress: 40,
  created_at: '2026-03-14T08:21:00Z',
  error: null,
  ...changes,
});

describe('Jobs', () => {
  beforeEach(() => {
    fetchMock.mockGlobal();
  });

  afterEach(() => {
    fetchMock.mockRestore();
    localStorage.clear();
  });

  it('shows an empty state without jobs', async () => {
    renderRoute('/jobs');

    expect(await screen.findByText('No orders yet')).toBeVisible();
  });

  it('updates the progress until the job is completed', async () => {
    addJob(mockJob);
    fetchMock.getOnce(JOB_ENDPOINT, createResponse({}));
    fetchMock.get(
      JOB_ENDPOINT,
      createResponse({ status: 'done', progress: 100 })
    );
    renderRoute('/jobs');

    expect(await screen.findByText('In progress')).toBeVisible();
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '40'
    );

    expect(
      await screen.findByText('Completed', {}, { timeout: 2000 })
    ).toBeVisible();
    expect(screen.getByText('100%')).toBeVisible();
    expect(
      screen.queryByRole('button', { name: 'Cancel' })
    ).not.toBeInTheDocument();
  });

  it.each([
    { status: 'done', text: 'Completed' },
    { status: 'cancelled', text: 'Cancelled' },
  ] as const)(
    'keeps a $status job without asking the backend',
    async ({ status, text }) => {
      addJob({ ...mockJob, status });
      renderRoute('/jobs');

      expect(await screen.findByText(text)).toBeVisible();
      expect(fetchMock.callHistory.calls()).toHaveLength(0);
    }
  );

  it('confirms the cancel request and keeps the job', async () => {
    addJob(mockJob);
    fetchMock.get(JOB_ENDPOINT, createResponse({}));
    fetchMock.post(
      CANCEL_ENDPOINT,
      createResponse({ status: 'cancelled', progress: 41 }),
      { delay: 50 }
    );
    renderRoute('/jobs');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' })
    );
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
    expect(screen.getByText('Cancelling your order…')).toBeVisible();

    expect(
      await screen.findByText('Your cancellation is confirmed.')
    ).toBeVisible();
    expect(await screen.findByText('Cancelled')).toBeVisible();
    expect(getSavedJobs()).toEqual([
      { ...mockJob, status: 'cancelled', progress: 41 },
    ]);
  });

  it('explains why a finished job cannot be cancelled', async () => {
    addJob(mockJob);
    fetchMock.getOnce(JOB_ENDPOINT, createResponse({ progress: 99 }));
    fetchMock.get(
      JOB_ENDPOINT,
      createResponse({ status: 'done', progress: 100 })
    );
    fetchMock.post(CANCEL_ENDPOINT, {
      status: 409,
      body: { error: { code: 'conflict', message: 'Already done' } },
    });
    renderRoute('/jobs');
    await screen.findByText('In progress');

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(await screen.findByText('Completed')).toBeVisible();
    expect(
      screen.getByText('It was completed before we could cancel it.')
    ).toBeVisible();
  });

  it('keeps a job that the backend has removed', async () => {
    addJob({ ...mockJob, status: 'running', progress: 60 });
    fetchMock.get(JOB_ENDPOINT, {
      status: 404,
      body: { error: { code: 'not_found', message: 'Not found' } },
    });
    renderRoute('/jobs');

    expect(await screen.findByText('Expired')).toBeVisible();
    expect(screen.getByText('60%')).toBeVisible();
  });

  it('keeps the last progress when the backend is down', async () => {
    addJob({ ...mockJob, status: 'running', progress: 60 });
    fetchMock.get(JOB_ENDPOINT, 500);
    renderRoute('/jobs');

    expect(await screen.findByText('Reconnecting…')).toBeVisible();
    expect(screen.getByText('60%')).toBeVisible();
  });
});
