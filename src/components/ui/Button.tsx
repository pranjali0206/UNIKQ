import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'ghost' | 'ghost-dark' | 'navy';

type Common = {
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  /** Replaces the default arrow icon. */
  trailingIcon?: ReactNode;
  icon?: ReactNode;
  className?: string;
  size?: 'md' | 'sm';
  onClick?: () => void;
};

type AsLink = Common & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
  type?: never;
  disabled?: never;
};
type AsButton = Common & {
  href?: undefined;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

const variants: Record<Variant, string> = {
  // Text on sky buttons is navy (brief).
  primary: 'bg-sky text-navy hover:shadow-[0_14px_28px_-12px_rgb(0_204_255/0.75)]',
  ghost: 'border border-navy/25 bg-paper/60 text-navy backdrop-blur-sm hover:border-navy/70',
  'ghost-dark':
    'border border-paper/35 bg-paper/5 text-paper backdrop-blur-sm hover:border-paper/80 hover:bg-paper/10',
  navy: 'bg-navy text-paper hover:shadow-[0_14px_28px_-12px_rgb(11_37_69/0.7)]',
};

type Ripple = { id: number; x: number; y: number; size: number };

export default function Button(props: AsLink | AsButton) {
  const {
    children,
    variant = 'primary',
    arrow,
    trailingIcon,
    icon,
    className,
    size = 'md',
  } = props;
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const sizePx = Math.max(r.width, r.height) * 2;
    const ripple = {
      id: e.timeStamp,
      x: e.clientX - r.left - sizePx / 2,
      y: e.clientY - r.top - sizePx / 2,
      size: sizePx,
    };
    setRipples((list) => [...list, ripple]);
    window.setTimeout(() => setRipples((list) => list.filter((x) => x.id !== ripple.id)), 650);
  };

  const classes = cn(
    'group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-pill font-bold',
    'transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[var(--ease-reveal)]',
    'hover:-translate-y-0.5 active:translate-y-0',
    size === 'md' ? 'min-h-12 px-6 text-[15px]' : 'min-h-11 px-5 text-sm',
    variants[variant],
    'disabled:pointer-events-none disabled:opacity-60',
    className,
  );

  const inner = (
    <>
      {icon}
      <span className="relative">{children}</span>
      {trailingIcon && (
        <span
          aria-hidden="true"
          className="relative inline-flex transition-transform duration-200 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5"
        >
          {trailingIcon}
        </span>
      )}
      {arrow && !trailingIcon && (
        <ArrowRight
          aria-hidden="true"
          className="relative size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
          strokeWidth={2.25}
        />
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="ripple"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        className={classes}
        onPointerDown={onPointerDown}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        {...(props.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={classes}
      onPointerDown={onPointerDown}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {inner}
    </button>
  );
}
