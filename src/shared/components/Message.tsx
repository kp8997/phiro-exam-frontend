import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

import { PAGE_TITLE_ID } from '../constants/pageTitle';

type MessageProps = {
  icon: LucideIcon;
  title: string;
  titleTag?: 'h1' | 'h2';
  text: string;
  children?: ReactNode;
};

const Message = ({
  icon: Icon,
  title,
  titleTag: Title = 'h2',
  text,
  children,
}: MessageProps) => (
  <div className="appear flex flex-col items-center px-4 py-12 text-center">
    <span className="flex size-16 items-center justify-center rounded-full bg-accent-light text-accent">
      <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
    </span>
    <Title
      id={Title === 'h1' ? PAGE_TITLE_ID : undefined}
      className="mt-5 text-2xl font-medium"
    >
      {title}
    </Title>
    <p className="mt-1 mb-6 max-w-md text-text-subdued">{text}</p>
    {children}
  </div>
);

export default Message;
