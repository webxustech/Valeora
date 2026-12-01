import { Link, type LinkProps } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'inline';
type ButtonSize = 'default' | 'compact';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  to: LinkProps['to'];
} & Omit<LinkProps, 'to' | 'children' | 'className'>;

type NativeButtonProps = BaseProps & {
  to?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function getClasses(variant: ButtonVariant, size: ButtonSize, className: string): string {
  const base =
    'v-pressable v-hover-arrow inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-semibold tracking-[0.09em] uppercase text-[0.78rem] rounded-[var(--v-radius-sm)] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed';

  if (variant === 'inline') {
    return `${base} v-link-underline px-0 py-1 bg-transparent text-[var(--v-ink)] ${className}`;
  }

  const padding = size === 'compact' ? 'h-10 px-4' : 'h-12 px-6';

  if (variant === 'secondary') {
    return `${base} ${padding} bg-transparent text-[var(--v-ink)] border border-[var(--v-hairline)] hover:border-[var(--v-accent)] ${className}`;
  }

  return `${base} ${padding} bg-[var(--v-accent)] text-[var(--v-accent-ink)] hover:bg-[var(--v-accent-hover)] ${className}`;
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'default',
    showArrow = variant === 'inline',
    children,
    className = '',
  } = props;

  const classes = getClasses(variant, size, className);
  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowUpRight className="v-arrow-icon h-4 w-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (props.to !== undefined) {
    const {
      to,
      variant: _v,
      size: _s,
      showArrow: _a,
      children: _c,
      className: _cl,
      ...linkRest
    } = props;
    return (
      <Link to={to} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    showArrow: _a,
    children: _c,
    className: _cl,
    type = 'button',
    ...btnRest
  } = props;

  return (
    <button type={type} className={classes} {...btnRest}>
      {content}
    </button>
  );
}
