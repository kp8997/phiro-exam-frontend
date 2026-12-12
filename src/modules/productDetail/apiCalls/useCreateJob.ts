import { useMutation } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import { saveJob } from '../../../shared/utils/jobStorage';
import type { CreateJobResponse } from '../types';

type CreateJobParams = {
  productId: string;
  productName: string;
};

const createJob = ({ productName }: CreateJobParams) =>
  request<CreateJobResponse>('/api/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ label: productName }),
  });

const useCreateJob = () =>
  useMutation({
    mutationFn: createJob,
    onSuccess: ({ job_id }, { productId, productName }) =>
      saveJob({
        job_id,
        productId,
        productName,
        status: 'queued',
        progress: 0,
        created_at: new Date().toISOString(),
        error: null,
      }),
  });

export default useCreateJob;
