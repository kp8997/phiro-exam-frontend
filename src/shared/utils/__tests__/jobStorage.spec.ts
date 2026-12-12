import type { Job } from '../../types/jobs';
import { addJob, getSavedJobs, updateActiveJob } from '../jobStorage';

const createJob = (jobId: string): Job => ({
  job_id: jobId,
  productId: 'ast_1',
  productName: 'Stella poster 1',
  status: 'queued',
  progress: 0,
  created_at: '2026-03-14T08:21:00Z',
  error: null,
});

describe('jobStorage', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('returns an empty list when nothing is saved', () => {
    expect(getSavedJobs()).toEqual([]);
  });

  it('returns an empty list when the saved data is damaged', () => {
    localStorage.setItem('phiro/jobs', '[{');

    expect(getSavedJobs()).toEqual([]);
  });

  it('adds the newest job first', () => {
    addJob(createJob('job_1'));
    addJob(createJob('job_2'));

    expect(getSavedJobs()).toEqual([createJob('job_2'), createJob('job_1')]);
  });

  it('updates a saved job in place', () => {
    addJob(createJob('job_1'));
    addJob(createJob('job_2'));
    updateActiveJob('job_1', { progress: 40 });

    expect(getSavedJobs()).toEqual([
      createJob('job_2'),
      { ...createJob('job_1'), progress: 40 },
    ]);
  });

  it('never changes a finished job', () => {
    addJob({ ...createJob('job_1'), status: 'cancelled' });
    updateActiveJob('job_1', { status: 'running', progress: 40 });

    expect(getSavedJobs()).toEqual([
      { ...createJob('job_1'), status: 'cancelled' },
    ]);
  });
});
