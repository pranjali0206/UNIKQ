import { cn } from '../../lib/cn';

/** Convex curve, 60px tall, sitting on the bottom edge of a section. */
export default function CurveDivider({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn(
        'pointer-events-none absolute inset-x-0 bottom-0 block h-[60px] w-full',
        className,
      )}
    >
      <path d="M0 60 C 360 0 1080 0 1440 60 Z" fill="currentColor" />
    </svg>
  );
}
