import { getButtonClasses, type ButtonIntent } from './styles';

type ButtonProps = {
  text: string;
  onClick: VoidFunction;
  intent?: ButtonIntent;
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
    className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${getButtonClasses(intent)}`}
  >
    {text}
  </button>
);

export default Button;
