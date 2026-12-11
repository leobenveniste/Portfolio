import React from 'react';

export type BadgeVariant = 'status' | 'category' | 'tag' | 'accent';

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  status:
    'inline-flex items-center gap-2 px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary',
  category:
    'inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-brand-neon font-mono text-label-sm uppercase border border-light-outline-variant dark:border-dark-outline-variant',
  tag: 'inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant',
  accent:
    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-light-primary/10 dark:bg-brand-neon/10 border border-light-primary/40 dark:border-brand-neon/40 font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'tag',
  dot = false,
  className = '',
  children,
}) => (
  <span className={`${BADGE_CLASSES[variant]} ${className}`}>
    {dot && (
      <span
        className="inline-block w-2 h-2 bg-light-primary dark:bg-brand-neon shrink-0"
        aria-hidden="true"
      />
    )}
    {children}
  </span>
);
