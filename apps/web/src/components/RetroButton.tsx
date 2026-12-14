import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type RetroButtonVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

export interface RetroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RetroButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASS: Record<RetroButtonVariant, string> = {
  default: '',
  primary: 'is-primary',
  success: 'is-success',
  warning: 'is-warning',
  error: 'is-error',
};

export default function RetroButton({
  variant = 'default',
  type = 'button',
  className = '',
  disabled = false,
  children,
  ...rest
}: RetroButtonProps) {
  const classes = [
    'nes-btn cq-pixel-btn inline-flex items-center justify-center gap-2 px-3 py-2 text-center',
    VARIANT_CLASS[variant],
    disabled ? 'is-disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
