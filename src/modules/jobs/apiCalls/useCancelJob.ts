import { useMutation, useQueryClient } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { JobResponse } from '../../../shared/types/jobs';
import {
  getSavedJobs,
  updateActiveJob,
} from '../../../shared/utils/jobStorage';
import { JOBS_QUERY_KEY } from '../constants';

const cancelJob = (jobId: string) =>
  request<JobResponse>(`/api/jobs/${jobId}/cancel`, { method: 'POST' });

const useCancelJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelJob,
    onSuccess: (response, jobId) => {
      updateActiveJob(jobId, response);
      queryClient.setQueryData(JOBS_QUERY_KEY, getSavedJobs());
    },
    onError: () => queryClient.invalidateQueries({ queryKey: JOBS_QUERY_KEY }),
  });
};

export default useCancelJob;
