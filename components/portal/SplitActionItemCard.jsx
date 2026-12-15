'use client';

import React from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  Plus,
  Check,
  FileText,
  Sparkles,
} from 'lucide-react';
import ActionButton from './ActionButton';
import InlineFeedback from './InlineFeedback';

export function SplitActionItemCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)]"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-[var(--surface-subtle)]" />
      <div className="space-y-2.5 p-4">
        <div className="h-4 w-24 animate-pulse rounded-full bg-[var(--surface-subtle)]" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-[var(--surface-subtle)]" />
        <div className="h-4 w-full animate-pulse rounded bg-[var(--surface-subtle)]" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-[var(--surface-subtle)]" />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-[var(--surface-subtle)] px-4 py-3">
        <div className="h-4 w-28 animate-pulse rounded bg-[var(--surface-subtle)]" />
        <div className="h-12 w-32 animate-pulse rounded-[var(--radius-md)] bg-[var(--surface-subtle)]" />
      </div>
    </div>
  );
}

export default function SplitActionItemCard({
  destination,
  selected = false,
  errorMessage = '',
  onOpenDetail,
  onToggleSelect,
  onRetry,
}) {
  const isClosed = destination.availability === 'closed';
  const has30Plus = Boolean(destination.guide30);

  return (
    <article
      className={[
        'flex flex-col overflow-hidden rounded-[14px] border bg-[var(--surface-card)] shadow-[var(--shadow-card)] transition-colors',
        selected
          ? 'border-[var(--status-success-border)] ring-1 ring-[var(--status-success-border)]'
          : 'border-[var(--border-subtle)]',
      ].join(' ')}
    >
      {/* ZONA A: Cuerpo clicable dedicado al detalle (sin botones anidados) */}
      <button
        type="button"
        onClick={() => onOpenDetail?.(destination)}
        aria-label={`Ver detalle y guía de ${destination.city}, ${destination.country}`}
        className="group flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--border-focus)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-subtle)]">
          <Image
            src={destination.image}
            alt={`${destination.city}, ${destination.country}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />

          {/* Badges superiores */}
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-semibold text-[var(--ink-primary)] shadow-xs">
              {destination.language}
            </span>
            {has30Plus && (
              <span className="rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-2.5 py-1 text-[12px] font-semibold text-[var(--status-info-ink)]">
                30+
              </span>
            )}
          </div>

          <div className="absolute right-3 top-3">
            {selected ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-2.5 py-1 text-[12px] font-semibold text-[var(--status-success-ink)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                En tu plan
              </span>
            ) : isClosed ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--status-closed-border)] bg-[var(--status-closed-bg)] px-2.5 py-1 text-[12px] font-semibold text-[var(--status-closed-ink)]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Cupo cerrado
              </span>
            ) : destination.featured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-blue)] px-2.5 py-1 text-[12px] font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5 text-[var(--action-primary)]" aria-hidden="true" />
                Popular
              </span>
            ) : null}
          </div>
        </div>

        {/* Orden de lectura: 1. País → 2. Ciudad → 3. Resumen → 4. Acceso a detalle */}
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[12px] font-semibold text-[var(--ink-muted)]">
            <span className="mr-1" aria-hidden="true">
              {destination.flag}
            </span>
            {destination.country}
          </p>

          <h3 className="mt-0.5 text-[18px] font-bold leading-snug text-[var(--ink-primary)]">
            {destination.city}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--ink-body)]">
            {destination.description}
          </p>

          <div className="mt-auto flex items-center gap-1 pt-3 text-[14px] font-semibold text-[var(--brand-teal-ink)]">
            <span>Ver detalle y guía</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </button>

      {/* ZONA B: Acción directa independiente del detalle */}
      <div className="border-t border-[var(--surface-subtle)] bg-[var(--surface-card)] px-4 py-3">
        {errorMessage ? (
          <InlineFeedback
            variant="error"
            message={errorMessage}
            actionLabel="Reintentar"
            onAction={() => onRetry?.(destination)}
          />
        ) : (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ink-muted)]">
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {isClosed
                    ? 'Próxima apertura'
                    : `Desde ${destination.minWeeks} sem · PDF`}
                </span>
              </p>
            </div>

            {isClosed ? (
              <ActionButton
                variant="closed"
                onClick={() => onOpenDetail?.(destination)}
                className="shrink-0 px-3.5 text-[14px]"
              >
                Otras fechas
              </ActionButton>
            ) : selected ? (
              <ActionButton
                variant="confirmed"
                onClick={() => onToggleSelect?.(destination)}
                aria-pressed="true"
                className="shrink-0 px-3.5 text-[14px]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Seleccionado
                </span>
              </ActionButton>
            ) : (
              <ActionButton
                variant="secondary"
                onClick={() => onToggleSelect?.(destination)}
                aria-pressed="false"
                className="shrink-0 px-3.5 text-[14px]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Preseleccionar
                </span>
              </ActionButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
