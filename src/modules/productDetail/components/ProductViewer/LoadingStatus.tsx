type LoadingStatusProps = {
  loadedCount: number;
  frameCount: number;
};

const LoadingStatus = ({ loadedCount, frameCount }: LoadingStatusProps) => (
  <div
    role="status"
    hidden={loadedCount === frameCount}
    className="appear pointer-events-none absolute inset-x-0 bottom-4 flex justify-center"
  >
    <p className="flex items-center gap-3 rounded-full border border-border bg-background py-2 pr-5 pl-3 text-sm text-text-subdued">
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
          pathLength={frameCount}
          strokeDasharray={`${loadedCount} ${frameCount}`}
          className="stroke-accent transition-[stroke-dasharray] duration-300"
        />
      </svg>
      Preparing the 360° view
    </p>
  </div>
);

export default LoadingStatus;
