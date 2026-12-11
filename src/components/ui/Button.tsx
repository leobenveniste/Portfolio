import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-light-primary dark:bg-brand-neon text-light-on-primary dark:text-light-on-primary-container font-medium hover:bg-light-secondary dark:hover:bg-dark-primary border border-transparent',
  secondary:
    'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon hover:text-light-primary dark:hover:text-brand-neon',
  outline:
    'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon hover:text-light-primary dark:hover:text-dark-primary',
  ghost:
    'bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-brand-neon border border-light-primary/40 dark:border-brand-neon/40 hover:border-light-primary dark:hover:border-brand-neon',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-label-sm font-mono uppercase rounded-sm',
  md: 'h-10 px-4 text-label-lg font-body rounded',
  lg: 'h-11 px-6 text-label-lg font-body rounded',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    className={`inline-flex items-center justify-center gap-2 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon disabled:opacity-40 disabled:pointer-events-none ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md';
  variant?: 'outline' | 'secondary';
}

export const IconButton: React.FC<IconButtonProps> = ({
  size = 'sm',
  variant = 'outline',
  className = '',
  children,
  type = 'button',
  ...rest
}) => {
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  const bg =
    variant === 'outline'
      ? 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
      : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant';

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center ${dim} rounded border ${bg} text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-brand-neon hover:text-light-primary dark:hover:text-brand-neon transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon disabled:opacity-30 disabled:pointer-events-none shrink-0 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-0.5 shrink-0 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`h-full px-2.5 rounded-sm font-mono text-label-sm uppercase inline-flex items-center justify-center transition-colors duration-state-change ${
              active
                ? 'bg-light-primary dark:bg-brand-neon text-light-on-primary dark:text-light-on-primary-container font-semibold'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
