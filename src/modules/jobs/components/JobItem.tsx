import { Link, generatePath } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import Button from '../../../shared/components/Button';
import type { Job } from '../../../shared/types/jobs';
import useCancelJob from '../apiCalls/useCancelJob';
import { isActive } from '../utils';
import ProgressBar from './ProgressBar';
import StatusBadge from './StatusBadge';

const DATE_FORMAT = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

type JobItemProps = {
  job: Job;
};

const JobItem = ({ job }: JobItemProps) => {
  const { mutate: cancelJob, isPending, isSuccess, error } = useCancelJob();
  const { job_id: id, productId, productName, status, progress } = job;
  const isJobActive = isActive(job);

  return (
    <li className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4 md:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            to={generatePath(ROUTES.PRODUCT_DETAIL, { productId })}
            className="font-medium hover:underline"
          >
            {productName}
          </Link>
          <p className="text-sm wrap-anywhere text-text-subdued">
            {id}, started {DATE_FORMAT.format(new Date(job.created_at))}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <ProgressBar
        label={`Progress of ${productName}`}
        progress={progress}
        isStopped={!isJobActive && status !== 'done'}
      />

      {isJobActive && (
        <div className="self-end">
          <Button
            text={isPending ? 'Cancelling…' : 'Cancel job'}
            disabled={isPending}
            onClick={() => cancelJob(job)}
          />
        </div>
      )}
      {isSuccess && (
        <p role="status" className="text-sm">
          Cancel request received. The job stopped at {progress}%.
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-danger">
          The job was not cancelled. {error.message}
        </p>
      )}
      {status === 'failed' && (
        <p className="text-sm text-danger">{job.error}</p>
      )}
      {status === 'expired' && (
        <p className="text-sm text-text-subdued">
          The server no longer has this job, so its result is unknown.
        </p>
      )}
    </li>
  );
};

export default JobItem;
