const TONE_CLASSES = {
  neutral: 'bg-placeholder text-text',
  accent: 'bg-accent-light text-accent',
  success: 'bg-success-light text-success',
  danger: 'bg-danger-light text-danger',
  muted: 'bg-background text-text-subdued ring-1 ring-border ring-inset',
};

export type BadgeTone = keyof typeof TONE_CLASSES;

type BadgeProps = {
  text: string;
  tone: BadgeTone;
};

const Badge = ({ text, tone }: BadgeProps) => (
  <span
    className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${TONE_CLASSES[tone]}`}
  >
    {text}
  </span>
);

export default Badge;
