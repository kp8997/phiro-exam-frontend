import Icon from '../../../../shared/components/Icon';

type ZoomButtonProps = {
  label: string;
  iconPath: string;
  disabled: boolean;
  onClick: VoidFunction;
};

const ZoomButton = ({
  label,
  iconPath,
  disabled,
  onClick,
}: ZoomButtonProps) => (
  <button
    type="button"
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className="flex size-11 cursor-pointer items-center justify-center rounded-md border border-border-strong bg-surface transition-colors hover:bg-placeholder disabled:cursor-not-allowed disabled:opacity-40"
  >
    <Icon path={iconPath} />
  </button>
);

export default ZoomButton;
