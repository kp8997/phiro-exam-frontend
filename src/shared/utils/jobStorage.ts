import type { Job } from '../types/jobs';
import isActiveJob from './isActiveJob';

const STORAGE_KEY = 'phiro/jobs';

export const getSavedJobs = (): Job[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
};

const setSavedJobs = (jobs: Job[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));

export const addJob = (job: Job) => setSavedJobs([job, ...getSavedJobs()]);

export const updateActiveJob = (jobId: string, changes: Partial<Job>) =>
  setSavedJobs(
    getSavedJobs().map(job =>
      job.job_id === jobId && isActiveJob(job) ? { ...job, ...changes } : job
    )
  );
