'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--action-primary)] text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)] active:bg-[var(--action-primary-active)] font-bold shadow-sm',
  secondary:
    'bg-transparent text-[var(--ink-primary)] border border-[var(--brand-blue)] hover:bg-[var(--brand-blue)]/5 active:bg-[var(--brand-blue)]/10 font-semibold',
  tertiary:
    'bg-transparent text-[var(--brand-teal-ink)] underline underline-offset-4 hover:opacity-80 font-semibold px-2',
  closed:
    'bg-[var(--status-closed-bg)] text-[var(--status-closed-ink)] border border-[var(--status-closed-border)] font-semibold',
  confirmed:
    'bg-[var(--status-success-bg)] text-[var(--status-success-ink)] border border-[var(--status-success-border)] font-semibold',
};

export default function ActionButton({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  onDark = false,
  className = '',
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading;
  const focusRing = onDark
    ? 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]'
    : 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]';

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      className={[
        'inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-4 py-2.5 text-[15px] leading-tight transition-transform active:scale-[0.98]',
        focusRing,
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        fullWidth ? 'w-full' : '',
        isDisabled ? 'cursor-not-allowed opacity-70 active:scale-100' : 'cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
