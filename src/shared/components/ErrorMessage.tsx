import { CloudOff } from 'lucide-react';

import Button from './Button';
import Message from './Message';

type ErrorMessageProps = {
  title: string;
  onRetry: VoidFunction;
};

const ErrorMessage = ({ title, onRetry }: ErrorMessageProps) => (
  <div role="alert">
    <Message
      icon={CloudOff}
      title={title}
      text="Please check your connection, then try again."
    >
      <Button text="Try again" onClick={onRetry} />
    </Message>
  </div>
);

export default ErrorMessage;
