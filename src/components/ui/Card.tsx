import React from 'react';

export type CardVariant = 'default' | 'visor' | 'dashed';

interface CardProps {
  variant?: CardVariant;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}

const CARD_BASE = 'p-gutter-lg rounded transition-colors duration-state-change';

const CARD_VARIANTS: Record<CardVariant, string> = {
  default:
    'bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant',
  visor:
    'tech-visor bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant',
  dashed:
    'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-dashed border-light-outline-variant dark:border-dark-outline-variant',
};

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  interactive = false,
  className = '',
  children,
}) => (
  <div
    className={`${CARD_BASE} ${CARD_VARIANTS[variant]} ${
      interactive ? 'hover:border-light-primary dark:hover:border-brand-neon' : ''
    } ${className}`}
  >
    {children}
  </div>
);
