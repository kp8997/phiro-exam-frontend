import { PAGE_TITLE_ID } from '../constants/pageTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';

type PageHeaderProps = {
  title: string;
  summary: string;
};

const PageHeader = ({ title, summary }: PageHeaderProps) => {
  useDocumentTitle(title);

  return (
    <div className="flex flex-wrap items-baseline gap-x-3">
      <h1 id={PAGE_TITLE_ID} className="text-3xl font-medium">
        {title}
      </h1>
      <p role="status" className="text-text-subdued tabular-nums">
        {summary}
      </p>
    </div>
  );
};

export default PageHeader;
