type SkeletonProps = {
  className: string;
  delayMs?: number;
};

const Skeleton = ({ className, delayMs = 0 }: SkeletonProps) => (
  <div
    aria-hidden="true"
    className={`animate-breathe rounded-md bg-placeholder ${className}`}
    style={{ animationDelay: `${delayMs}ms` }}
  />
);

export default Skeleton;
