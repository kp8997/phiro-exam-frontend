import { useQuery } from '@tanstack/react-query';

import ApiError from '../../../shared/api/ApiError';
import request from '../../../shared/api/request';
import type { Job, JobResponse } from '../../../shared/types/jobs';
import { getSavedJobs, saveJob } from '../../../shared/utils/jobStorage';
import { JOBS_QUERY_KEY } from '../constants';
import { isActive } from '../utils';

const POLLING_INTERVAL_PER_JOB_MS = 1000;

const refreshJob = async (job: Job, signal: AbortSignal) => {
  try {
    const response = await request<JobResponse>(`/api/jobs/${job.job_id}`, {
      signal,
    });
    saveJob({ ...job, ...response });
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404)) throw error;
    saveJob({ ...job, status: 'expired' });
  }
};

const refreshActiveJobs = async (signal: AbortSignal) => {
  const activeJobs = getSavedJobs().filter(isActive);
  await Promise.all(activeJobs.map(job => refreshJob(job, signal)));

  return getSavedJobs();
};

const getPollingInterval = (jobs: Job[] = []) =>
  jobs.filter(isActive).length * POLLING_INTERVAL_PER_JOB_MS || false;

const useGetJobs = () =>
  useQuery({
    queryKey: JOBS_QUERY_KEY,
    queryFn: ({ signal }) => refreshActiveJobs(signal),
    initialData: getSavedJobs,
    refetchInterval: ({ state }) => getPollingInterval(state.data),
    gcTime: 0,
  });

export default useGetJobs;
