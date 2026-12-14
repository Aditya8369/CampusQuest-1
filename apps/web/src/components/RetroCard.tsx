import type { HTMLAttributes, ReactNode } from 'react';

export type RetroCardVariant = 'default' | 'dark' | 'rounded';

export interface RetroCardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  variant?: RetroCardVariant;
  children: ReactNode;
}

export default function RetroCard({
  title,
  variant = 'default',
  className = '',
  children,
  ...rest
}: RetroCardProps) {
  const nesClasses = [
    'nes-container',
    title ? 'with-title' : '',
    variant === 'dark' ? 'is-dark' : '',
    variant === 'rounded' ? 'is-rounded' : '',
    'bg-card text-ink border-pixel-border max-w-full overflow-hidden',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={nesClasses} {...rest}>
      {title ? <p className="title font-pixel text-xs sm:text-sm">{title}</p> : null}
      {children}
    </div>
  );
}
