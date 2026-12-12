import { useId, useState } from 'react';
import { Info } from 'lucide-react';

type InfoTooltipProps = {
  label: string;
  text: string;
};

const InfoTooltip = ({ label, text }: InfoTooltipProps) => {
  const tooltipId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <div className="relative" onMouseEnter={open} onMouseLeave={close}>
      <button
        type="button"
        aria-label={label}
        aria-describedby={tooltipId}
        onClick={open}
        onFocus={open}
        onBlur={close}
        onKeyDown={event => event.key === 'Escape' && close()}
        className="flex size-11 cursor-help items-center justify-center rounded-md text-text-subdued transition-colors hover:text-accent"
      >
        <Info aria-hidden="true" className="size-5" />
      </button>
      <div
        id={tooltipId}
        role="tooltip"
        hidden={!isOpen}
        className="appear absolute right-0 bottom-full z-10 w-72 max-w-[80vw] pb-2"
      >
        <p className="rounded-md bg-text px-4 py-3 text-sm text-surface shadow-lg">
          {text}
        </p>
      </div>
    </div>
  );
};

export default InfoTooltip;
