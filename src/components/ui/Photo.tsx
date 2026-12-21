import { images } from '../../data/images';
import type { ImageKey } from '../../data/images';
import { cn } from '../../lib/cn';
import CanopyArt from './CanopyArt';

type Props = {
  image: ImageKey;
  className?: string;
  /** Classes for the image or drawing itself (e.g. hover zoom). */
  mediaClassName?: string;
  priority?: boolean;
  sizes?: string;
  /** Set when the surrounding link already names the image. */
  decorative?: boolean;
};

/**
 * One image slot from data/images.ts. Shows the photo when a file is set,
 * otherwise the drawn fallback with the same alt text.
 */
export default function Photo({
  image,
  className,
  mediaClassName,
  priority,
  sizes,
  decorative,
}: Props) {
  const entry = images[image];
  const alt = decorative ? '' : entry.alt;

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {entry.file ? (
        <img
          src={entry.file}
          alt={alt}
          width={entry.width}
          height={entry.height}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={cn('absolute inset-0 h-full w-full object-cover', mediaClassName)}
        />
      ) : (
        <div
          role={decorative ? undefined : 'img'}
          aria-label={decorative ? undefined : alt}
          aria-hidden={decorative ? true : undefined}
          className={cn('absolute inset-0', mediaClassName)}
        >
          {entry.art === 'slot' ? (
            // Image slot waiting for its file: a plain navy panel naming the slot.
            <div className="bg-navy-2 text-on-navy-muted bg-blueprint grid h-full w-full place-items-center p-4 text-center">
              <span className="font-mono text-[13px] tracking-wide">
                {image}
                <span className="text-paper/60 mt-1 block text-[11px]">image slot</span>
              </span>
            </div>
          ) : (
            <CanopyArt kind={entry.art} className="h-full w-full" />
          )}
        </div>
      )}
    </div>
  );
}
