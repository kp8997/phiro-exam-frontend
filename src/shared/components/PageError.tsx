import ErrorMessage from './ErrorMessage';

const reloadPage = () => window.location.reload();

const PageError = () => (
  <ErrorMessage title="This page couldn’t be opened" onRetry={reloadPage} />
);

export default PageError;
