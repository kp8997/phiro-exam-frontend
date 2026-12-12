type ProgressBarProps = {
  label: string;
  progress: number;
  isStopped: boolean;
};

const ProgressBar = ({ label, progress, isStopped }: ProgressBarProps) => (
  <div className="flex items-center gap-3">
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 flex-1 overflow-hidden rounded-full bg-placeholder"
    >
      <div
        className={`h-full rounded-full transition-[width] duration-1000 ease-linear motion-reduce:transition-none ${isStopped ? 'bg-border-strong' : 'bg-accent'}`}
        style={{ width: `${progress}%` }}
      />
    </div>
    <span className="w-12 text-right text-sm tabular-nums">{progress}%</span>
  </div>
);

export default ProgressBar;
