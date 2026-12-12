import type { Job } from '../types/jobs';

const isActiveJob = ({ status }: Job) =>
  status === 'queued' || status === 'running';

export default isActiveJob;
