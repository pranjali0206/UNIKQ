import { cn } from '../../lib/cn';

/**
 * Convex curve, 60px tall, standing on the top edge of its parent (overlapping it by
 * 1px, so no hairline shows between them).
 */
export default function CurveDivider({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn(
        'pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] block h-[60px] w-full',
        className,
      )}
    >
      <path d="M0 60 C 360 0 1080 0 1440 60 Z" fill="currentColor" />
    </svg>
  );
}
