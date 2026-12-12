import { useMutation } from '@tanstack/react-query';

import request from '../../../shared/api/request';
import type { CreateJobResponse } from '../types';

const createJob = (label: string) =>
  request<CreateJobResponse>('/api/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ label }),
  });

const useCreateJob = () => useMutation({ mutationFn: createJob });

export default useCreateJob;
