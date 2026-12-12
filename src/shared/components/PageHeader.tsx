import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  summary: string;
  children?: ReactNode;
};

const PageHeader = ({ title, summary, children }: PageHeaderProps) => (
  <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2">
    <div className="flex flex-wrap items-baseline gap-x-3">
      <h1 className="text-3xl font-medium">{title}</h1>
      <p role="status" className="text-text-subdued tabular-nums">
        {summary}
      </p>
    </div>
    {children}
  </div>
);

export default PageHeader;
