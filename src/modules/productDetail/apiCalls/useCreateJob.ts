import { useMutation } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import { addJob } from '../../../shared/utils/jobStorage';
import type { CreateJobResponse } from '../types';

type CreateJobParams = {
  productId: string;
  productName: string;
  productImageUrl?: string;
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
    onSuccess: ({ job_id }, product) =>
      addJob({
        ...product,
        job_id,
        status: 'queued',
        progress: 0,
        created_at: new Date().toISOString(),
        error: null,
      }),
  });

export default useCreateJob;
