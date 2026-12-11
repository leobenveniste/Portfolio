import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, className = '', ...rest }) => (
  <div className="flex flex-col gap-gutter-xs">
    {label && (
      <label
        htmlFor={id}
        className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
      >
        {label}
      </label>
    )}
    <input
      id={id}
      className={`h-10 px-3 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder-light-outline dark:placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-brand-neon transition-colors duration-state-change ${className}`}
      {...rest}
    />
  </div>
);

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, id, className = '', ...rest }) => (
  <div className="flex flex-col gap-gutter-xs">
    {label && (
      <label
        htmlFor={id}
        className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
      >
        {label}
      </label>
    )}
    <textarea
      id={id}
      className={`px-3 py-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder-light-outline dark:placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-brand-neon transition-colors duration-state-change ${className}`}
      {...rest}
    />
  </div>
);
