import type { Job } from '../../shared/types/jobs';

export const isActive = ({ status }: Job) =>
  status === 'queued' || status === 'running';
