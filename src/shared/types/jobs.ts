export type JobStatus =
  'queued' | 'running' | 'done' | 'failed' | 'cancelled' | 'expired';

export type JobResponse = {
  job_id: string;
  status: JobStatus;
  progress: number;
  created_at: string;
  error: string | null;
};

export type Job = JobResponse & {
  productId: string;
  productName: string;
  productImageUrl?: string;
};
