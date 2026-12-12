import type { Job } from '../types/jobs';

const STORAGE_KEY = 'phiro/jobs';

export const getSavedJobs = (): Job[] =>
  JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');

export const saveJob = (job: Job) => {
  const savedJobs = getSavedJobs();
  const isSaved = savedJobs.some(({ job_id: id }) => id === job.job_id);

  const updatedJobs = isSaved
    ? savedJobs.map(savedJob =>
        savedJob.job_id === job.job_id ? job : savedJob
      )
    : [job, ...savedJobs];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedJobs));
};
