import type { LucideIcon } from 'lucide-react';

type IconButtonProps = {
  label: string;
  icon: LucideIcon;
  disabled: boolean;
  onClick: VoidFunction;
};

const IconButton = ({
  label,
  icon: Icon,
  disabled,
  onClick,
}: IconButtonProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    aria-disabled={disabled}
    onClick={disabled ? undefined : onClick}
    className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-strong bg-surface transition hover:bg-placeholder aria-disabled:cursor-not-allowed aria-disabled:opacity-40 md:size-9"
  >
    <Icon aria-hidden="true" className="size-5 md:size-4" />
  </button>
);

export default IconButton;
