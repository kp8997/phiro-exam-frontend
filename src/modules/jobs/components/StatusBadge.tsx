import Badge, { type BadgeTone } from '../../../shared/components/Badge';
import type { JobStatus } from '../../../shared/types/jobs';

const STATUS_CONFIGS: Record<JobStatus, { text: string; tone: BadgeTone }> = {
  queued: { text: 'Queued', tone: 'neutral' },
  running: { text: 'In progress', tone: 'accent' },
  done: { text: 'Completed', tone: 'success' },
  failed: { text: 'Failed', tone: 'danger' },
  cancelled: { text: 'Cancelled', tone: 'muted' },
  expired: { text: 'Expired', tone: 'muted' },
};

type StatusBadgeProps = {
  status: JobStatus;
};

const StatusBadge = ({ status }: StatusBadgeProps) => (
  <Badge {...STATUS_CONFIGS[status]} />
);

export default StatusBadge;
