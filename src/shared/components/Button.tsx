const INTENT_CLASSES = {
  primary: 'border-accent bg-accent text-surface hover:bg-accent-hover',
  secondary: 'border-border-strong bg-surface hover:bg-placeholder',
};

type ButtonProps = {
  text: string;
  onClick: VoidFunction;
  intent?: keyof typeof INTENT_CLASSES;
  disabled?: boolean;
};

const Button = ({
  text,
  onClick,
  intent = 'secondary',
  disabled = false,
}: ButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`min-h-11 cursor-pointer rounded-md border px-4 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${INTENT_CLASSES[intent]}`}
  >
    {text}
  </button>
);

export default Button;
