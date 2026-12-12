type ProgressRingProps = {
  value: number;
  max: number;
};

const ProgressRing = ({ value, max }: ProgressRingProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth="3"
    className="size-6 -rotate-90"
  >
    <circle cx="12" cy="12" r="9" className="stroke-placeholder" />
    <circle
      cx="12"
      cy="12"
      r="9"
      pathLength={max}
      strokeDasharray={`${value} ${max}`}
      className="stroke-accent transition-[stroke-dasharray] duration-300"
    />
  </svg>
);

export default ProgressRing;
