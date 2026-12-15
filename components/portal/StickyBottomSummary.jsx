'use client';

import React from 'react';
import { CheckCircle2, Lock, AlertCircle, ChevronUp } from 'lucide-react';
import ActionButton from './ActionButton';

export default function StickyBottomSummary({
  status = 'empty', // 'loading' | 'empty' | 'ready' | 'error' | 'closed' | 'confirmed'
  selectedItems = [],
  errorMessage = '',
  onInspectSummary,
  onPrimaryAction,
  primaryLabel = 'Confirmar plan',
}) {
  const count = selectedItems.length;
  const namesPreview = selectedItems.map((item) => item.city).join(' · ');
  const isEmpty = status === 'empty' || (status === 'ready' && count === 0);
  const isLoading = status === 'loading';
  const isConfirmed = status === 'confirmed';
  const isClosed = status === 'closed';
  const isError = status === 'error';

  return (
    <div
      role="region"
      aria-label="Resumen de tu selección"
      className={[
        'fixed inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-bar)]',
        // En móvil se posiciona justo sobre BottomNav (64px + safe-area) sin taparla;
        // En tablet/desktop (>= md) se ancla al borde inferior solo en el área del workspace (sin cubrir el sidebar).
        'bottom-[calc(64px+env(safe-area-inset-bottom))] md:bottom-0 md:left-60 lg:left-64',
      ].join(' ')}
    >
      {/* Franja compacta de alerta para Error o Cerrado */}
      {isError && (
        <div
          role="alert"
          className="flex items-center gap-2 border-b border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] px-4 py-2 text-[13px] font-medium text-[var(--status-danger-ink)] md:px-8"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {errorMessage || 'No pudimos guardar tu plan. Intenta de nuevo.'}
          </span>
        </div>
      )}

      {isClosed && (
        <div
          role="status"
          className="flex items-center gap-2 border-b border-[var(--status-closed-border)] bg-[var(--status-closed-bg)] px-4 py-2 text-[13px] font-medium text-[var(--status-closed-ink)] md:px-8"
        >
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            La selección actual tiene cupo cerrado. Cambia de fecha o consulta con un asesor.
          </span>
        </div>
      )}

      <div
        className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 md:px-8"
        style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
      >
        {/* Bloque izquierdo: resumen en máx. 2 líneas */}
        <div className="min-w-0 flex-1">
          {isConfirmed ? (
            <div className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-success-ink)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold text-[var(--status-success-ink)]">
                  Preselección confirmada
                </p>
                <p className="truncate text-[13px] text-[var(--ink-muted)]">
                  {namesPreview || 'Guardada en tu portal'}
                </p>
              </div>
            </div>
          ) : isEmpty ? (
            <div>
              <p className="truncate text-[14px] font-bold text-[var(--ink-primary)]">
                Sin destinos en tu plan
              </p>
              <p className="truncate text-[13px] text-[var(--ink-muted)]">
                Preselecciona hasta 3 ciudades para cotizar
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="min-w-0">
                <p className="tabular-nums truncate text-[14px] font-bold text-[var(--ink-primary)]">
                  {count} en tu plan
                </p>
                <p className="truncate text-[13px] text-[var(--ink-muted)]">
                  {namesPreview}
                </p>
              </div>
              {onInspectSummary && count > 0 && (
                <button
                  type="button"
                  onClick={onInspectSummary}
                  className="inline-flex min-h-[48px] shrink-0 items-center gap-1 rounded-[var(--radius-sm)] px-2 text-[13px] font-semibold text-[var(--brand-teal-ink)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
                >
                  <span className="hidden sm:inline">Ver resumen</span>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Bloque derecho: único botón primario del flujo */}
        <div className="shrink-0">
          {isClosed ? (
            <ActionButton variant="secondary" onClick={onPrimaryAction}>
              Cambiar destino
            </ActionButton>
          ) : isConfirmed ? (
            <ActionButton variant="confirmed" onClick={onInspectSummary || onPrimaryAction}>
              Ver mi plan
            </ActionButton>
          ) : (
            <ActionButton
              variant="primary"
              loading={isLoading}
              disabled={isEmpty}
              onClick={onPrimaryAction}
              className="min-w-[136px] sm:min-w-[164px]"
            >
              {isLoading
                ? 'Guardando...'
                : isError
                  ? 'Reintentar'
                  : primaryLabel}
            </ActionButton>
          )}
        </div>
      </div>
    </div>
  );
}
