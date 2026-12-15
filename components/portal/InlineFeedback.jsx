'use client';

import React from 'react';
import { AlertCircle, CheckCircle2, Info, Lock, AlertTriangle } from 'lucide-react';

const STYLES = {
  info: {
    container: 'bg-[var(--status-info-bg)] border-[var(--status-info-border)] text-[var(--status-info-ink)]',
    Icon: Info,
    role: 'status',
  },
  success: {
    container: 'bg-[var(--status-success-bg)] border-[var(--status-success-border)] text-[var(--status-success-ink)]',
    Icon: CheckCircle2,
    role: 'status',
  },
  warning: {
    container: 'bg-[var(--status-warning-bg)] border-[var(--status-warning-border)] text-[var(--status-warning-ink)]',
    Icon: AlertTriangle,
    role: 'status',
  },
  error: {
    container: 'bg-[var(--status-danger-bg)] border-[var(--status-danger-border)] text-[var(--status-danger-ink)]',
    Icon: AlertCircle,
    role: 'alert',
  },
  closed: {
    container: 'bg-[var(--status-closed-bg)] border-[var(--status-closed-border)] text-[var(--status-closed-ink)]',
    Icon: Lock,
    role: 'status',
  },
};

export default function InlineFeedback({
  variant = 'info',
  title,
  message,
  actionLabel,
  onAction,
  className = '',
}) {
  const { container, Icon, role } = STYLES[variant] || STYLES.info;

  return (
    <div
      role={role}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={`flex flex-col gap-2 rounded-[var(--radius-sm)] border p-3.5 text-[14px] leading-snug sm:flex-row sm:items-center sm:justify-between ${container} ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div className="space-y-0.5">
          {title && <p className="font-semibold">{title}</p>}
          {message && <p>{message}</p>}
        </div>
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-current px-3.5 text-[14px] font-semibold transition-opacity active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
