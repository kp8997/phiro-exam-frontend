import Button from './Button';

type ErrorMessageProps = {
  title: string;
  message: string;
  onRetry: VoidFunction;
};

const ErrorMessage = ({ title, message, onRetry }: ErrorMessageProps) => (
  <div role="alert" className="flex flex-col items-center gap-4 py-12">
    <div className="text-center">
      <p className="font-medium">{title}</p>
      <p className="text-text-subdued">{message}</p>
    </div>
    <Button text="Try again" onClick={onRetry} />
  </div>
);

export default ErrorMessage;
