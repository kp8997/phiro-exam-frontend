import type { ReactNode } from 'react';

type ViewerMessageProps = {
  isVisible: boolean;
  children: ReactNode;
};

const ViewerMessage = ({ isVisible, children }: ViewerMessageProps) => (
  <div
    role="status"
    hidden={!isVisible}
    className="appear pointer-events-none absolute inset-x-0 bottom-4 flex justify-center"
  >
    <p className="flex min-h-10 items-center gap-3 rounded-full border border-border bg-background pr-5 pl-3 text-sm text-text-subdued">
      {children}
    </p>
  </div>
);

export default ViewerMessage;
