import { cn } from '../../lib/cn';

/** Shared classes for the floating-label fields. */
export const fieldBox = (invalid: boolean, extra?: string) =>
  cn(
    'peer w-full rounded-input border bg-paper px-4 pb-2.5 pt-6 text-[16px] text-navy',
    'transition-[border-color,box-shadow] duration-200',
    'focus:outline-none focus-visible:outline-none',
    invalid
      ? 'border-error focus:shadow-[0_0_0_3px_rgb(192_57_43/0.18)]'
      : 'border-transparent focus:shadow-[0_0_0_3px_rgb(0_204_255/0.3)]',
    extra,
  );

export const floatingLabel = (floated: boolean) =>
  cn(
    'pointer-events-none absolute left-4 origin-left text-muted transition-transform duration-200',
    floated ? 'top-2 scale-[0.8] font-semibold text-navy' : 'top-4 scale-100',
  );

/**
 * Pencil outline drawn over each field (RoughBorder, a later sibling of the
 * `peer` control). It carries the field's visible boundary: navy at rest,
 * sky on focus, red when invalid. The real border stays transparent, except
 * in forced-colours mode where the system draws it.
 */
export const sketchBorder =
  'text-navy/65 transition-colors duration-200 peer-hover:text-navy peer-focus:text-sky-deep peer-aria-invalid:text-error';

/** Stable roughjs seed per field, so each outline wobbles differently. */
export const sketchSeed = (id: string) => [...id].reduce((sum, c) => sum + c.charCodeAt(0), 0);
