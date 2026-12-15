'use client';

import React from 'react';
import { Check, Search, X } from 'lucide-react';

export default function FilterChipBar({
  chips = [],
  activeChipId = 'all',
  onSelectChip,
  searchTerm = '',
  onSearchChange,
  totalCount = 0,
  hasActiveFilters = false,
  onClearFilters,
  loading = false,
}) {
  if (loading) {
    return (
      <div className="space-y-3" aria-label="Cargando filtros">
        <div className="h-12 w-full animate-pulse rounded-[var(--radius-sm)] bg-[var(--surface-subtle)]" />
        <div className="flex gap-2 overflow-hidden">
          {[84, 112, 88, 96].map((width, idx) => (
            <div
              key={idx}
              style={{ width }}
              className="h-12 shrink-0 animate-pulse rounded-full bg-[var(--surface-subtle)]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <section aria-label="Buscar y filtrar destinos" className="space-y-3">
      {/* Buscador accesible >= 16px para evitar auto-zoom iOS */}
      <div className="relative">
        <label htmlFor="portal-destination-search" className="sr-only">
          Buscar destino por ciudad, país o idioma
        </label>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ink-muted)]"
          aria-hidden="true"
        />
        <input
          id="portal-destination-search"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          value={searchTerm}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Buscar ciudad, país o idioma..."
          autoComplete="off"
          className="min-h-[48px] w-full rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-card)] py-2.5 pl-11 pr-12 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--border-focus)]"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange?.('')}
            aria-label="Limpiar búsqueda"
            className="absolute right-0 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--border-focus)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Fila horizontal de chips con peek derecho y gap >= 8px */}
      <div className="relative -mx-4 md:mx-0">
        <div
          role="group"
          aria-label="Filtros rápidos"
          className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-4 py-1 md:flex-wrap md:overflow-visible md:px-0"
        >
          {chips.map((chip) => {
            const isActive = activeChipId === chip.id;
            const isDisabled = Boolean(chip.disabled);

            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isActive}
                aria-disabled={isDisabled || undefined}
                disabled={isDisabled}
                onClick={() => !isDisabled && onSelectChip?.(chip.id)}
                className={[
                  'inline-flex min-h-[48px] shrink-0 snap-start items-center gap-1.5 rounded-full border px-4 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                  isDisabled
                    ? 'cursor-not-allowed border-[var(--status-closed-border)] bg-[var(--status-closed-bg)] text-[var(--status-closed-ink)]'
                    : isActive
                      ? 'border-[var(--brand-blue)] bg-[var(--brand-blue)] font-semibold text-white'
                      : 'border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-[var(--surface-subtle)]',
                ].join(' ')}
              >
                {isActive && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span>{chip.label}</span>
                {typeof chip.count === 'number' && (
                  <span
                    className={[
                      'tabular-nums text-[12px]',
                      isActive ? 'text-white/85' : 'text-[var(--ink-muted)]',
                    ].join(' ')}
                  >
                    ({chip.count})
                  </span>
                )}
              </button>
            );
          })}

          {hasActiveFilters && onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-1 rounded-full px-3 text-[14px] font-semibold text-[var(--brand-teal-ink)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              Limpiar
            </button>
          )}
        </div>
        {/* Indicador visual sutil de scroll horizontal en móvil (peek) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--surface-canvas)] to-transparent md:hidden"
        />
      </div>

      {/* Contador en vivo */}
      <p aria-live="polite" className="text-[13px] font-medium text-[var(--ink-muted)]">
        Mostrando{' '}
        <span className="tabular-nums font-bold text-[var(--ink-primary)]">{totalCount}</span>{' '}
        {totalCount === 1 ? 'destino disponible para explorar' : 'destinos disponibles para explorar'}
      </p>
    </section>
  );
}
