import PageHeader from '../../../shared/components/PageHeader';
import type { Job } from '../../../shared/types/jobs';
import isActiveJob from '../../../shared/utils/isActiveJob';
import useGetJobs from '../apiCalls/useGetJobs';
import EmptyState from './EmptyState';
import JobItem from './JobItem';

const getSummary = (jobs: Job[], isReconnecting: boolean) => {
  if (jobs.length === 0) return '';
  if (isReconnecting) return 'Reconnecting…';

  return `${jobs.filter(isActiveJob).length} active, ${jobs.length} in total`;
};

const Jobs = () => {
  const { data: jobs, isError } = useGetJobs();

  return (
    <>
      <PageHeader title="Orders" summary={getSummary(jobs, isError)} />

      {jobs.length === 0 ? (
        <EmptyState />
      ) : (
        <ul
          aria-label="Orders"
          className="mt-4 divide-y divide-border rounded-md border border-border bg-surface"
        >
          {jobs.map(job => (
            <JobItem key={job.job_id} job={job} />
          ))}
        </ul>
      )}
    </>
  );
};

export default Jobs;
