type ButtonProps = {
  text: string;
  onClick: VoidFunction;
};

const Button = ({ text, onClick }: ButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className="min-h-11 cursor-pointer rounded-md border border-border-strong bg-surface px-4 font-medium transition-colors hover:bg-placeholder"
  >
    {text}
  </button>
);

export default Button;
