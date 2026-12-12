import type { LucideIcon } from 'lucide-react';

type ZoomButtonProps = {
  label: string;
  icon: LucideIcon;
  disabled: boolean;
  onClick: VoidFunction;
};

const ZoomButton = ({
  label,
  icon: Icon,
  disabled,
  onClick,
}: ZoomButtonProps) => (
  <button
    type="button"
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className="flex size-11 cursor-pointer items-center justify-center rounded-md border border-border-strong bg-surface transition hover:bg-placeholder disabled:cursor-not-allowed disabled:opacity-40"
  >
    <Icon aria-hidden="true" className="size-5" />
  </button>
);

export default ZoomButton;
