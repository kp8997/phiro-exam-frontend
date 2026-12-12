import { useRef } from 'react';
import { Link, generatePath } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import Button from '../../../shared/components/Button';
import FadeImage from '../../../shared/components/FadeImage';
import type { Job } from '../../../shared/types/jobs';
import isActiveJob from '../../../shared/utils/isActiveJob';
import useCancelJob from '../apiCalls/useCancelJob';
import JobNote from './JobNote';
import ProgressBar from './ProgressBar';
import StatusBadge from './StatusBadge';

type JobItemProps = {
  job: Job;
};

const JobItem = ({ job }: JobItemProps) => {
  const rowRef = useRef<HTMLLIElement>(null);
  const { mutate: cancelJob, status: cancelStatus } = useCancelJob();
  const { job_id: id, productId, productName, productImageUrl, status } = job;
  const isActive = isActiveJob(job);

  const keepFocus = () => {
    const row = rowRef.current;
    const focused = document.activeElement;

    if (focused === document.body || row?.contains(focused)) {
      row?.focus({ preventScroll: true });
    }
  };

  return (
    <li
      ref={rowRef}
      tabIndex={-1}
      className="-outline-offset-2 grid grid-cols-[2.75rem_1fr_auto] items-center gap-x-3 px-3 py-2.5 md:grid-cols-[2.75rem_minmax(17rem,4fr)_7rem_5fr_6rem] md:gap-x-4 lg:gap-x-6 md:px-5"
    >
      <div className="row-span-2 size-11 overflow-hidden rounded-md bg-placeholder">
        {productImageUrl && (
          <FadeImage
            src={productImageUrl}
            alt=""
            className="size-full object-cover"
          />
        )}
      </div>

      <Link
        to={generatePath(ROUTES.PRODUCT_DETAIL, { productId })}
        viewTransition
        className="truncate text-sm font-medium hover:underline md:text-base"
      >
        {productName}
      </Link>

      <div className="justify-self-end md:row-span-2 md:justify-self-start">
        <StatusBadge status={status} />
      </div>

      <div className="col-span-2 md:col-span-1 md:col-start-2">
        <JobNote job={job} cancelStatus={cancelStatus} />
      </div>

      <div
        className={`flex min-h-13 items-center md:min-h-11 md:col-span-1 md:col-start-4 md:row-span-2 md:row-start-1 ${isActive ? 'col-span-2' : 'col-span-3'}`}
      >
        <ProgressBar
          label={`Progress of ${productName}`}
          progress={job.progress}
          isStopped={!isActive && status !== 'done'}
        />
      </div>

      {isActive && (
        <div className="my-1 justify-self-end md:my-0 md:col-start-5 md:row-span-2 md:row-start-1">
          <Button
            text="Cancel"
            disabled={cancelStatus === 'pending'}
            onClick={() => cancelJob(id, { onSettled: keepFocus })}
          />
        </div>
      )}
    </li>
  );
};

export default JobItem;
