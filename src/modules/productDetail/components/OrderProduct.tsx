import { CircleCheck } from 'lucide-react';
import { Link } from 'react-router';

import { ROUTES } from '../../../routes/constants';
import Button from '../../../shared/components/Button';
import InfoTooltip from '../../../shared/components/InfoTooltip';
import useCreateJob from '../apiCalls/useCreateJob';

type OrderProductProps = {
  productId: string;
  productName: string;
  productImageUrl?: string;
};

const OrderProduct = (product: OrderProductProps) => {
  const { mutate: createJob, data, isError, isPending } = useCreateJob();

  return (
    <div className="flex flex-col gap-2 border-t border-border pt-6">
      <div className="grid grid-cols-[1fr_auto] gap-1">
        <Button
          text={isPending ? 'Sending your order…' : 'Order'}
          intent="primary"
          disabled={isPending}
          onClick={() => createJob(product)}
        />
        <InfoTooltip
          label="What happens when I order?"
          text="This is a demo order. It starts a simulated long job on our system, about one minute, so you can follow its progress."
        />
      </div>
      <Link
        to={ROUTES.JOBS}
        viewTransition
        className="self-start py-2 underline underline-offset-4"
      >
        Track your orders
      </Link>
      {data && (
        <p
          key={data.job_id}
          role="status"
          className="appear flex gap-3 rounded-md bg-success-light px-4 py-3 text-success"
        >
          <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <span>
            Order received. Its number is <strong>{data.job_id}</strong>.
          </span>
        </p>
      )}
      {isError && (
        <p
          role="alert"
          className="appear rounded-md bg-danger-light px-4 py-3 text-danger"
        >
          Your order didn’t go through. Please try again in a moment.
        </p>
      )}
    </div>
  );
};

export default OrderProduct;
