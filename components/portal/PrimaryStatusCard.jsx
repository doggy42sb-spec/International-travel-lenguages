'use client';

import React from 'react';
import { CheckCircle2, Lock, AlertCircle, CalendarClock, ArrowRight } from 'lucide-react';
import ActionButton from './ActionButton';

export default function PrimaryStatusCard({
  status = 'empty', // 'loading' | 'empty' | 'active' | 'confirmed' | 'error' | 'closed'
  stageText = 'Etapa 1 de 5 · Preselección',
  progressPercent = 20,
  metaPill = 'Objetivo: 2026',
  title,
  description,
  ctaLabel,
  onCtaClick,
  errorMessage,
  onRetry,
}) {
  if (status === 'loading') {
    return (
      <section
        aria-label="Cargando estado de tu viaje"
        className="rounded-[var(--radius-lg)] bg-[var(--brand-blue)]/12 p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="h-4 w-40 animate-pulse rounded bg-[var(--brand-blue)]/20" />
          <div className="h-6 w-24 animate-pulse rounded-full bg-[var(--brand-blue)]/20" />
        </div>
        <div className="mt-4 h-2 w-full animate-pulse rounded-full bg-[var(--brand-blue)]/15" />
        <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-[var(--brand-blue)]/20" />
        <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-[var(--brand-blue)]/15" />
        <div className="mt-5 h-12 w-full animate-pulse rounded-[var(--radius-md)] bg-[var(--brand-blue)]/20 sm:w-56" />
      </section>
    );
  }

  if (status === 'error') {
    return (
      <section
        role="alert"
        className="rounded-[var(--radius-lg)] border border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] p-5 text-[var(--status-danger-ink)]"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <div className="flex-1 space-y-1">
            <p className="text-[12px] font-semibold uppercase tracking-wide">
              Error de sincronización
            </p>
            <h2 className="text-[18px] font-bold leading-snug">
              No pudimos actualizar el estado de tu viaje
            </h2>
            <p className="text-[14px]">
              {errorMessage || 'Revisa tu conexión e inténtalo nuevamente. Tus selecciones siguen guardadas en este dispositivo.'}
            </p>
          </div>
        </div>
        {onRetry && (
          <div className="mt-4">
            <ActionButton variant="secondary" onClick={onRetry} fullWidth className="sm:w-auto">
              Reintentar
            </ActionButton>
          </div>
        )}
      </section>
    );
  }

  if (status === 'closed') {
    return (
      <section
        aria-label="Estado del programa cerrado"
        className="rounded-[var(--radius-lg)] border border-[var(--status-closed-border)] bg-[var(--status-closed-bg)] p-5 text-[var(--status-closed-ink)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide">
            <Lock className="h-4 w-4" aria-hidden="true" />
            Convocatoria cerrada
          </span>
          <span className="rounded-full border border-[var(--status-closed-border)] bg-white px-2.5 py-0.5 text-[12px] font-semibold">
            {metaPill}
          </span>
        </div>
        <h2 className="mt-3 text-[18px] font-bold leading-snug text-[var(--ink-primary)]">
          {title || 'El periodo actual cerró inscripciones'}
        </h2>
        <p className="mt-1.5 text-[14px] leading-relaxed">
          {description || 'Puedes consultar tus guías o hablar con un asesor para reprogramar tu inicio.'}
        </p>
        {ctaLabel && onCtaClick && (
          <div className="mt-4">
            <ActionButton variant="secondary" onClick={onCtaClick} fullWidth className="sm:w-auto">
              {ctaLabel}
            </ActionButton>
          </div>
        )}
      </section>
    );
  }

  const isConfirmed = status === 'confirmed';

  return (
    <section
      aria-label="Estado actual y siguiente tarea"
      className="rounded-[var(--radius-lg)] bg-[var(--surface-brand)] p-5 text-[var(--ink-inverse)] shadow-sm"
    >
      {/* 1. Etapa y progreso */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] font-semibold tracking-wide text-white/85">
          {stageText}
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[12px] font-semibold text-white">
          {isConfirmed ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--action-primary)]" aria-hidden="true" />
          ) : (
            <CalendarClock className="h-3.5 w-3.5 text-[var(--action-primary)]" aria-hidden="true" />
          )}
          <span className="tabular-nums">{metaPill}</span>
        </span>
      </div>

      {/* Barra de progreso */}
      <div
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/18"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progreso del proceso: ${progressPercent}%`}
      >
        <div
          className="h-full rounded-full bg-[var(--action-primary)] transition-all duration-300"
          style={{ width: `${Math.min(100, Math.max(8, progressPercent))}%` }}
        />
      </div>

      {/* 2. Título de la tarea principal + 3. Contexto */}
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-1">
          <h2 className="text-[19px] font-bold leading-snug text-white sm:text-[21px]">
            {title}
          </h2>
          <p className="text-[14px] leading-relaxed text-white/85">
            {description}
          </p>
        </div>

        {/* 4. Acción principal única */}
        {ctaLabel && onCtaClick && (
          <div className="shrink-0">
            <ActionButton
              variant="primary"
              onDark
              fullWidth
              onClick={onCtaClick}
              className="md:w-auto md:px-5"
            >
              <span className="inline-flex items-center gap-1.5">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </ActionButton>
          </div>
        )}
      </div>
    </section>
  );
}
