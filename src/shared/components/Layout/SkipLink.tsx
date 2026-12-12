import type { MouseEvent, RefObject } from 'react';

type SkipLinkProps = {
  targetRef: RefObject<HTMLElement | null>;
};

const SkipLink = ({ targetRef }: SkipLinkProps) => {
  const focusTarget = (event: MouseEvent) => {
    event.preventDefault();
    targetRef.current?.focus();
  };

  return (
    <a
      href="#main"
      onClick={focusTarget}
      className="fixed top-3.5 left-1/2 z-30 flex h-9 -translate-x-1/2 -translate-y-16 items-center rounded-full border border-accent bg-background px-4 text-sm text-accent outline-none transition-transform duration-200 ease-out focus:translate-y-0"
    >
      Skip to content
    </a>
  );
};

export default SkipLink;
