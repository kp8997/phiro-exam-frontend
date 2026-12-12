import type { JobStatus } from '../../../shared/types/jobs';

const STATUS_CONFIGS: Record<JobStatus, { text: string; className: string }> = {
  queued: { text: 'Queued', className: 'bg-placeholder text-text' },
  running: { text: 'In progress', className: 'bg-accent-light text-accent' },
  done: { text: 'Completed', className: 'bg-success-light text-success' },
  failed: { text: 'Failed', className: 'bg-danger-light text-danger' },
  cancelled: {
    text: 'Cancelled',
    className: 'bg-background text-text-subdued ring-1 ring-border ring-inset',
  },
  expired: {
    text: 'Expired',
    className: 'bg-background text-text-subdued ring-1 ring-border ring-inset',
  },
};

type StatusBadgeProps = {
  status: JobStatus;
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const { text, className } = STATUS_CONFIGS[status];

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors md:px-3 md:text-sm ${className}`}
    >
      {text}
    </span>
  );
};

export default StatusBadge;
