import { Link } from 'react-router';

import { getButtonClasses, type ButtonIntent } from './styles';

type LinkButtonProps = {
  text: string;
  to: string;
  intent?: ButtonIntent;
};

const LinkButton = ({ text, to, intent = 'secondary' }: LinkButtonProps) => (
  <Link to={to} viewTransition className={getButtonClasses(intent)}>
    {text}
  </Link>
);

export default LinkButton;
