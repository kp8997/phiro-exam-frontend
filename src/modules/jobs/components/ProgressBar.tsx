type ProgressBarProps = {
  label: string;
  progress: number;
  isStopped: boolean;
};

const ProgressBar = ({ label, progress, isStopped }: ProgressBarProps) => (
  <div className="flex flex-1 items-center gap-3">
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-1.5 flex-1 overflow-hidden rounded-full bg-placeholder"
    >
      <div
        className={`h-full rounded-full transition duration-1000 ease-linear ${isStopped ? 'bg-sand' : 'bg-accent'}`}
        style={{ transform: `translateX(${progress - 100}%)` }}
      />
    </div>
    <span className="w-10 text-right text-sm tabular-nums">{progress}%</span>
  </div>
);

export default ProgressBar;
