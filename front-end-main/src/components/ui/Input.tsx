import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  hint?: string;
}

export default function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  hint,
  className = '',
  id,
  ...rest
}: InputProps) {
  const inputId = id || `inp-${label?.replace(/\s/g, '-').toLowerCase() || Math.random()}`;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-ink-700">
          {label}
        </label>
      )}
      <div
        className={`flex items-center rounded-xl border-2 bg-white transition-all duration-200 ${
          error
            ? 'border-error-300 focus-within:border-error-400 focus-within:ring-4 focus-within:ring-error-100'
            : 'border-ink-200 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100'
        } ${className}`}
      >
        {leftIcon && <span className="pl-3.5 text-ink-400">{leftIcon}</span>}
        <input
          id={inputId}
          className={`h-12 w-full bg-transparent px-3.5 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none ${
            leftIcon ? 'pl-2' : ''
          } ${rightIcon ? 'pr-2' : ''}`}
          {...rest}
        />
        {rightIcon && <span className="pr-3.5 text-ink-400">{rightIcon}</span>}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-error-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-400">{hint}</p>
      ) : null}
    </div>
  );
}
