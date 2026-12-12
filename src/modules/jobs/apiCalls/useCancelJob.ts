import { useMutation, useQueryClient } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { Job, JobResponse } from '../../../shared/types/jobs';
import { saveJob } from '../../../shared/utils/jobStorage';
import { JOBS_QUERY_KEY } from '../constants';

const cancelJob = (job: Job) =>
  request<JobResponse>(`/api/jobs/${job.job_id}/cancel`, { method: 'POST' });

const useCancelJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelJob,
    onSuccess: async (response, job) => {
      await queryClient.cancelQueries({ queryKey: JOBS_QUERY_KEY });
      saveJob({ ...job, ...response });
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: JOBS_QUERY_KEY }),
  });
};

export default useCancelJob;
