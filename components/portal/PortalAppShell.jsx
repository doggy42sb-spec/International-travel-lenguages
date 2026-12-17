'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Compass,
  ClipboardList,
  FileText,
  UserCircle2,
  ExternalLink,
  LogOut,
  LogIn,
} from 'lucide-react';
import InternationalTravelLogo from '@/components/InternationalTravelLogo';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', fullLabel: 'Inicio · Mi Viaje', Icon: Compass },
  { id: 'plan', label: 'Mi Plan', fullLabel: 'Mi Plan y Cotizaciones', Icon: ClipboardList },
  { id: 'docs', label: 'Docs', fullLabel: 'Documentos y Guías', Icon: FileText },
  { id: 'perfil', label: 'Perfil', fullLabel: 'Perfil y Asesoría', Icon: UserCircle2 },
];

export default function PortalAppShell({
  activeTab = 'inicio',
  onSelectTab,
  title = 'Mi Viaje',
  stageLabel = 'Etapa 1 de 5',
  planCount = 0,
  hasBottomSummary = false,
  user = null,
  onSignOut,
  children,
}) {
  return (
    <div className="portal-surface flex min-h-dvh flex-col">
      {/* Header Móvil (< md): compacto 56px + safe-area-top */}
      <header
        className="sticky top-0 z-20 flex min-h-[56px] items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 md:hidden"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="flex min-w-0 items-center gap-2.5 py-1.5">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
            <Image
              src="/Logo ITL.png"
              alt="International Travel Languages"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[16px] font-bold leading-tight text-[var(--ink-primary)]">
              {title}
            </p>
            <p className="truncate text-[12px] font-medium text-[var(--ink-muted)]">
              Portal Estudiante · {stageLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              aria-label="Cerrar sesión"
              className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1 rounded-[var(--radius-sm)] px-2 text-[13px] font-semibold text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Salir</span>
            </button>
          ) : (
            <Link
              href="/registro"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1 rounded-[var(--radius-sm)] px-2 text-[13px] font-semibold text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Ingresar</span>
            </Link>
          )}

          <Link
            href="/"
            aria-label="Volver al sitio público de International Travel Languages"
            className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-1 rounded-[var(--radius-sm)] px-2 text-[13px] font-semibold text-[var(--brand-teal-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
          >
            <span>Web</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Navegación Superior Tablet / Desktop (>= md) */}
      <header className="sticky top-0 z-20 hidden h-16 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-card)] px-6 md:flex">
        <div className="flex items-center gap-5">
          <Link
            href="/portal"
            aria-label="Portal International Travel Languages"
            className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
          >
            <InternationalTravelLogo className="w-[172px]" priority />
          </Link>
          <span className="h-6 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <h1 className="text-[16px] font-bold text-[var(--ink-primary)]">{title}</h1>
            <span className="rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--status-info-ink)]">
              {stageLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden max-w-[200px] truncate text-[13px] font-semibold text-[var(--ink-primary)] lg:inline">
                {user.fullName || user.email}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--brand-blue)] px-3.5 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--brand-blue)]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Salir</span>
              </button>
            </>
          ) : (
            <Link
              href="/registro"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--action-primary)] px-4 text-[13px] font-bold text-[var(--action-on-primary)] transition-colors hover:bg-[var(--action-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Ingresar / Registrarse</span>
            </Link>
          )}
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
          >
            <span>Sitio público</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Cuerpo principal: Sidebar (>= md) + Main */}
      <div className="flex flex-1">
        {/* Panel Lateral Tablet / Desktop (>= md) — sin estirar la barra móvil */}
        <aside
          aria-label="Navegación del portal"
          className="sticky top-16 hidden h-[calc(100dvh-64px)] w-60 shrink-0 flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 md:flex lg:w-64"
        >
          <nav className="flex flex-col gap-2">
            <p className="px-3 pb-1 text-[12px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              Mi espacio
            </p>
            {NAV_ITEMS.map(({ id, fullLabel, Icon }) => {
              const isActive = activeTab === id;
              const badge = id === 'plan' && planCount > 0 ? planCount : 0;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTab?.(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'flex min-h-[48px] w-full items-center justify-between rounded-[var(--radius-md)] px-3.5 text-left text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                    isActive
                      ? 'bg-[var(--brand-blue)]/10 font-bold text-[var(--ink-primary)]'
                      : 'font-medium text-[var(--ink-body)] hover:bg-[var(--surface-subtle)]',
                  ].join(' ')}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{fullLabel}</span>
                  </span>
                  {badge > 0 && (
                    <span className="tabular-nums inline-flex min-w-[22px] items-center justify-center rounded-full bg-[var(--brand-blue)] px-1.5 py-0.5 text-[12px] font-bold text-white">
                      {badge > 9 ? '9+' : badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-3.5">
            <p className="text-[12px] font-semibold text-[var(--ink-primary)]">
              Acompañamiento ITL
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink-muted)]">
              Tu preselección y tus guías quedan listas para revisión con tu asesor.
            </p>
          </div>
        </aside>

        {/* Contenido principal con padding-bottom garantizado para no tapar contenido */}
        <main
          className={[
            'mx-auto w-full max-w-5xl flex-1 px-4 pt-5 md:px-8 md:pt-7',
            hasBottomSummary
              ? 'pb-[calc(64px+112px+env(safe-area-inset-bottom)+24px)] md:pb-[calc(96px+env(safe-area-inset-bottom)+32px)]'
              : 'pb-[calc(64px+env(safe-area-inset-bottom)+24px)] md:pb-12',
          ].join(' ')}
        >
          {children}
        </main>
      </div>

      {/* Barra Inferior Móvil (< md) — Máx. 4 destinos, exclusiva de /portal */}
      <nav
        aria-label="Navegación principal móvil"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-bar)] md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid h-16 grid-cols-4">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            const badge = id === 'plan' && planCount > 0 ? planCount : 0;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab?.(id)}
                aria-current={isActive ? 'page' : undefined}
                className="relative flex min-h-[48px] flex-col items-center justify-center gap-1 px-1 text-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--border-focus)]"
              >
                <span
                  className={[
                    'relative inline-flex h-8 w-14 items-center justify-center rounded-full transition-colors',
                    isActive
                      ? 'bg-[var(--brand-blue)]/12 text-[var(--ink-primary)]'
                      : 'text-[var(--ink-muted)]',
                  ].join(' ')}
                >
                  <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                  {badge > 0 && (
                    <span className="tabular-nums absolute -right-0.5 -top-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--brand-blue)] px-1 text-[11px] font-bold text-white">
                      {badge > 9 ? '9+' : badge}
                    </span>
                  )}
                </span>
                <span
                  className={[
                    'text-[12px] leading-none',
                    isActive
                      ? 'font-bold text-[var(--ink-primary)]'
                      : 'font-medium text-[var(--ink-muted)]',
                  ].join(' ')}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
