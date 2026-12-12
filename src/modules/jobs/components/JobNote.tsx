import { CircleCheck } from 'lucide-react';

import type { Job } from '../../../shared/types/jobs';

const DATE_FORMAT = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

type JobNoteProps = {
  job: Job;
  cancelStatus: 'idle' | 'pending' | 'success' | 'error';
};

const getNote = ({ job, cancelStatus }: JobNoteProps) => {
  if (cancelStatus === 'pending') return 'Cancelling your order…';
  if (cancelStatus === 'error') {
    return job.status === 'done'
      ? 'It was completed before we could cancel it.'
      : 'We couldn’t cancel it. Please try again.';
  }
  if (job.status === 'failed') return 'Something went wrong with this order.';
  if (job.status === 'expired') return 'We no longer have news of this order.';

  return `${job.job_id}, ${DATE_FORMAT.format(new Date(job.created_at))}`;
};

const JobNote = ({ job, cancelStatus }: JobNoteProps) => (
  <div role="status" className="text-sm text-text-subdued">
    {cancelStatus === 'success' ? (
      <p className="appear flex items-center gap-1.5 font-medium text-success">
        <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
        Your cancellation is confirmed.
      </p>
    ) : (
      <p>{getNote({ job, cancelStatus })}</p>
    )}
  </div>
);

export default JobNote;
