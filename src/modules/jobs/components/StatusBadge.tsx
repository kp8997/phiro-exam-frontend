import type { JobStatus } from '../../../shared/types/jobs';

const STATUS_CONFIGS: Record<JobStatus, { text: string; className: string }> = {
  queued: { text: 'Queued', className: 'bg-placeholder text-text' },
  running: { text: 'In progress', className: 'bg-info-light text-info' },
  done: { text: 'Completed', className: 'bg-accent-light text-accent' },
  failed: { text: 'Failed', className: 'bg-danger-light text-danger' },
  cancelled: { text: 'Cancelled', className: 'bg-warning-light text-warning' },
  expired: { text: 'Expired', className: 'bg-placeholder text-text' },
};

type StatusBadgeProps = {
  status: JobStatus;
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const { text, className } = STATUS_CONFIGS[status];

  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${className}`}
    >
      {text}
    </span>
  );
};

export default StatusBadge;
