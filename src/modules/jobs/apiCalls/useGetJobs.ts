import { useQuery } from '@tanstack/react-query';

import ApiError from '../../../shared/api/ApiError';
import request from '../../../shared/api/request';
import type { Job, JobResponse } from '../../../shared/types/jobs';
import isActiveJob from '../../../shared/utils/isActiveJob';
import {
  getSavedJobs,
  updateActiveJob,
} from '../../../shared/utils/jobStorage';
import { JOBS_QUERY_KEY } from '../constants';

const POLLING_INTERVAL_PER_JOB_MS = 1000;

const refreshJob = async ({ job_id: id }: Job) => {
  try {
    updateActiveJob(id, await request<JobResponse>(`/api/jobs/${id}`));
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404)) throw error;
    updateActiveJob(id, { status: 'expired' });
  }
};

const refreshActiveJobs = async () => {
  await Promise.all(getSavedJobs().filter(isActiveJob).map(refreshJob));

  return getSavedJobs();
};

const getPollingInterval = (jobs: Job[] = []) =>
  jobs.filter(isActiveJob).length * POLLING_INTERVAL_PER_JOB_MS || false;

const useGetJobs = () =>
  useQuery({
    queryKey: JOBS_QUERY_KEY,
    queryFn: refreshActiveJobs,
    initialData: getSavedJobs,
    refetchInterval: ({ state }) => getPollingInterval(state.data),
    gcTime: 0,
  });

export default useGetJobs;
