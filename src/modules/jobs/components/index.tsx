import useGetJobs from '../apiCalls/useGetJobs';
import EmptyState from './EmptyState';
import JobItem from './JobItem';

const Jobs = () => {
  const { data: jobs, error } = useGetJobs();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold">Jobs</h1>

      {error && (
        <p role="alert" className="mt-4 text-danger">
          Progress could not be updated. Trying again…
        </p>
      )}

      {jobs.length === 0 ? (
        <EmptyState />
      ) : (
        <ul aria-label="Jobs" className="mt-4 flex flex-col gap-4">
          {jobs.map(job => (
            <JobItem key={job.job_id} job={job} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Jobs;
