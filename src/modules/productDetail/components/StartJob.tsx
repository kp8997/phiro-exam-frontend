import { Link } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import Button from '../../../shared/components/Button';
import useCreateJob from '../apiCalls/useCreateJob';

type StartJobProps = {
  productId: string;
  productName: string;
};

const StartJob = ({ productId, productName }: StartJobProps) => {
  const { mutate: createJob, data, error, isPending } = useCreateJob();

  return (
    <div className="flex flex-col gap-3 border-t border-border pt-6">
      <Button
        text={isPending ? 'Sending request…' : 'Start job'}
        intent="primary"
        disabled={isPending}
        onClick={() => createJob({ productId, productName })}
      />
      {data && (
        <p role="status">
          Request received. Your job is <strong>{data.job_id}</strong>.
        </p>
      )}
      {error && <p role="alert">The job did not start. {error.message}</p>}
      <Link to={ROUTES.JOBS} className="self-start py-2 underline">
        View job status
      </Link>
    </div>
  );
};

export default StartJob;
