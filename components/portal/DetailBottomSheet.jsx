'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function DetailBottomSheet({
  isOpen = false,
  onClose,
  title,
  subtitle,
  footer,
  children,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Mover foco al botón de cierre para accesibilidad de teclado/lector
    const frame = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--surface-overlay)]"
      />

      {/* Hoja inferior móvil / Modal centrado tablet-desktop */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-sheet-title"
        className="relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[24px] bg-[var(--surface-card)] shadow-[var(--shadow-sheet)] md:max-h-[85dvh] md:max-w-[540px] md:rounded-[16px]"
      >
        {/* 1. Cabecera fija */}
        <div className="shrink-0 border-b border-[var(--border-subtle)] px-4 pb-3 pt-2.5 md:px-6 md:pt-4">
          {/* Tirador decorativo solo en móvil */}
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-[var(--border-strong)] md:hidden"
          />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 pt-1">
              <h2
                id="detail-sheet-title"
                className="text-[18px] font-bold leading-snug text-[var(--ink-primary)]"
              >
                {title}
              </h2>
              {subtitle && (
                <p className="mt-0.5 text-[13px] font-medium text-[var(--ink-muted)]">
                  {subtitle}
                </p>
              )}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2. Cuerpo con scroll interno */}
        <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6">{children}</div>

        {/* 3. Pie fijo con safe-area */}
        {footer && (
          <div
            className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 pt-3 md:px-6"
            style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
