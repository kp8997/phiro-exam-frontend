const BASE_CLASSES =
  'inline-flex min-h-11 items-center justify-center rounded-md border px-5 font-medium transition-colors';

const INTENT_CLASSES = {
  primary: 'border-accent bg-accent text-surface hover:bg-accent-hover',
  secondary: 'border-border-strong bg-surface hover:bg-placeholder',
};

export type ButtonIntent = keyof typeof INTENT_CLASSES;

export const getButtonClasses = (intent: ButtonIntent) =>
  `${BASE_CLASSES} ${INTENT_CLASSES[intent]}`;
