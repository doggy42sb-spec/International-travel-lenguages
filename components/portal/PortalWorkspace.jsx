'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { createClient } from '@supabase/supabase-js';
import { getSupabaseBrowserClient } from '@/lib/supabaseClient';
import {
  FileText,
  ExternalLink,
  CheckCircle2,
  Trash2,
  Compass,
  Clock,
} from 'lucide-react';
import { DESTINATIONS, PORTAL_FILTER_CHIPS } from '@/lib/destinations';
import PortalAppShell from './PortalAppShell';
import PrimaryStatusCard from './PrimaryStatusCard';
import FilterChipBar from './FilterChipBar';
import SplitActionItemCard from './SplitActionItemCard';
import StickyBottomSummary from './StickyBottomSummary';
import DetailBottomSheet from './DetailBottomSheet';
import ActionButton from './ActionButton';
import InlineFeedback from './InlineFeedback';

const MAX_SELECTIONS = 3;

function buildUpcomingMonths() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('es-CO', {
    month: 'long',
    year: 'numeric',
  });
  const months = [];
  for (let i = 1; i <= 8; i += 1) {
    const date = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const label = formatter.format(date);
    months.push(label.charAt(0).toUpperCase() + label.slice(1));
  }
  months.push('Más adelante');
  return months;
}

export default function PortalWorkspace() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState(['london']);
  const [limitFeedback, setLimitFeedback] = useState('');

  // Bottom sheet de detalle de destino o resumen de confirmación
  const [detailDestination, setDetailDestination] = useState(null);
  const [isConfirmSheetOpen, setIsConfirmSheetOpen] = useState(false);

  // Estado del envío de confirmación (cargando / error / confirmado)
  const [planStatus, setPlanStatus] = useState('ready'); // 'ready' | 'loading' | 'confirmed' | 'error'
  const [submitError, setSubmitError] = useState('');
  const [confirmedAt, setConfirmedAt] = useState('');
  const [applicantForm, setApplicantForm] = useState({
    name: '',
    email: '',
    startMonth: '',
  });
  const [formError, setFormError] = useState('');
  const [portalUser, setPortalUser] = useState(null);

  useEffect(() => {
    let mounted = true;
    let subscription = null;

    const applySession = (session) => {
      if (!mounted) return;
      if (!session?.user) {
        setPortalUser(null);
        return;
      }
      const fullName = session.user.user_metadata?.full_name || '';
      const email = session.user.email || '';
      setPortalUser({ id: session.user.id, fullName, email });
      setApplicantForm((prev) => ({
        ...prev,
        name: prev.name || fullName,
        email: prev.email || email,
      }));
    };

    try {
      const supabase = getSupabaseBrowserClient();
      supabase.auth.getSession().then(({ data }) => applySession(data?.session));
      const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        applySession(nextSession);
      });
      subscription = listener?.subscription || null;
    } catch {
      // Sin sesión activa
    }

    return () => {
      mounted = false;
      subscription?.unsubscribe?.();
    };
  }, []);

  const handlePortalSignOut = async () => {
    try {
      const supabase = getSupabaseBrowserClient();
      await supabase.auth.signOut();
      setPortalUser(null);
    } catch (err) {
      console.error('Error cerrando sesión del portal:', err);
    }
  };

  const catalogSectionRef = useRef(null);
  const upcomingMonths = useMemo(() => buildUpcomingMonths(), []);

  const selectedDestinations = useMemo(
    () => DESTINATIONS.filter((dest) => selectedIds.includes(dest.id)),
    [selectedIds]
  );

  // Contadores por chip
  const chipsWithCounts = useMemo(() => {
    return PORTAL_FILTER_CHIPS.map((chip) => {
      let count = DESTINATIONS.length;
      if (chip.id === '30plus') {
        count = DESTINATIONS.filter((d) => Boolean(d.guide30)).length;
      } else if (chip.id === 'open-only') {
        count = DESTINATIONS.filter((d) => d.availability === 'open').length;
      } else if (chip.id !== 'all') {
        count = DESTINATIONS.filter((d) => d.language === chip.id).length;
      }
      return { ...chip, count };
    });
  }, []);

  const filteredDestinations = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesChip =
        activeFilter === 'all' ||
        (activeFilter === '30plus' && Boolean(dest.guide30)) ||
        (activeFilter === 'open-only' && dest.availability === 'open') ||
        dest.language === activeFilter;

      const matchesSearch =
        !query ||
        dest.city.toLowerCase().includes(query) ||
        dest.country.toLowerCase().includes(query) ||
        dest.language.toLowerCase().includes(query);

      return matchesChip && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  const hasActiveFilters = activeFilter !== 'all' || searchTerm.trim().length > 0;

  const handleClearFilters = () => {
    setActiveFilter('all');
    setSearchTerm('');
  };

  const handleToggleSelect = (destination) => {
    if (destination.availability === 'closed') {
      setDetailDestination(destination);
      return;
    }

    setLimitFeedback('');
    setPlanStatus('ready');
    setSubmitError('');

    setSelectedIds((prev) => {
      if (prev.includes(destination.id)) {
        return prev.filter((id) => id !== destination.id);
      }
      if (prev.length >= MAX_SELECTIONS) {
        setLimitFeedback(
          `Puedes preseleccionar hasta ${MAX_SELECTIONS} destinos para comparar cotizaciones. Quita uno para agregar ${destination.city}.`
        );
        return prev;
      }
      return [...prev, destination.id];
    });
  };

  const scrollToCatalog = () => {
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenConfirmSheet = () => {
    setFormError('');
    setSubmitError('');
    setIsConfirmSheetOpen(true);
  };

  const handleConfirmPlan = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitError('');

    if (!applicantForm.name.trim() || !applicantForm.email.trim()) {
      setFormError('Ingresa tu nombre y correo electrónico para guardar tu preselección.');
      return;
    }

    if (!applicantForm.email.includes('@')) {
      setFormError('Revisa tu correo electrónico; parece tener un formato inválido.');
      return;
    }

    setPlanStatus('loading');

    const destinationsSummary = selectedDestinations
      .map((d) => `${d.city} (${d.language}${d.guide30 ? ', opción 30+' : ''})`)
      .join(', ');

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (supabaseUrl && supabaseKey) {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error } = await supabase.from('contacts').insert([
          {
            name: applicantForm.name.trim(),
            email: applicantForm.email.trim(),
            message: `[Portal Preselección] Destinos: ${destinationsSummary} | Inicio estimado: ${applicantForm.startMonth || 'Por definir'}`,
          },
        ]);
        if (error) throw error;
      }

      setConfirmedAt(
        new Intl.DateTimeFormat('es-CO', {
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date())
      );
      setPlanStatus('confirmed');
    } catch (err) {
      console.error('Error guardando preselección en portal:', err);
      setPlanStatus('error');
      setSubmitError(
        'No pudimos enviar tu solicitud en este momento. Tus destinos siguen guardados; intenta nuevamente.'
      );
    }
  };

  // Estado y textos dinámicos de PrimaryStatusCard
  const primaryCardProps = useMemo(() => {
    if (planStatus === 'confirmed') {
      return {
        status: 'confirmed',
        stageText: 'Etapa 2 de 5 · Cotización solicitada',
        progressPercent: 40,
        metaPill: confirmedAt ? `Confirmado ${confirmedAt}` : 'Confirmado',
        title: '¡Tu preselección quedó registrada!',
        description: `Un asesor de International Travel Languages preparará tu propuesta para ${selectedDestinations.map((d) => d.city).join(', ')} en menos de 24 horas.`,
        ctaLabel: 'Ver resumen confirmado',
        onCtaClick: handleOpenConfirmSheet,
      };
    }

    if (selectedDestinations.length === 0) {
      return {
        status: 'empty',
        stageText: 'Etapa 1 de 5 · Preselección de destinos',
        progressPercent: 15,
        metaPill: '0 de 3 elegidos',
        title: 'Elige tus destinos favoritos para iniciar tu cotización',
        description:
          'Filtra por idioma o programa 30+, revisa la guía oficial de cada ciudad y preselecciona hasta 3 opciones.',
        ctaLabel: 'Explorar destinos',
        onCtaClick: scrollToCatalog,
      };
    }

    // Cuando ya hay destinos seleccionados, el CTA primario único (#38b7b0) vive en StickyBottomSummary
    return {
      status: 'active',
      stageText: 'Etapa 1 de 5 · Preselección en curso',
      progressPercent: 30,
      metaPill: `${selectedDestinations.length} de ${MAX_SELECTIONS} en tu plan`,
      title: `Tienes ${selectedDestinations.length} ${selectedDestinations.length === 1 ? 'destino listo' : 'destinos listos'} para cotizar`,
      description: `Seleccionados: ${selectedDestinations.map((d) => d.city).join(' · ')}. Puedes sumar más opciones o confirmar tu plan desde la barra inferior.`,
    };
  }, [planStatus, confirmedAt, selectedDestinations]);

  const isMainScreen = activeTab === 'inicio';
  const showStickySummary = isMainScreen;

  const summaryStatus =
    planStatus === 'loading'
      ? 'loading'
      : planStatus === 'confirmed'
        ? 'confirmed'
        : planStatus === 'error'
          ? 'error'
          : selectedDestinations.length === 0
            ? 'empty'
            : 'ready';

  return (
    <PortalAppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      title={
        activeTab === 'inicio'
          ? 'Mi Viaje'
          : activeTab === 'plan'
            ? 'Mi Plan'
            : activeTab === 'docs'
              ? 'Documentos y Guías'
              : 'Perfil y Asesoría'
      }
      stageLabel={planStatus === 'confirmed' ? 'Etapa 2 de 5' : 'Etapa 1 de 5'}
      planCount={selectedDestinations.length}
      hasBottomSummary={showStickySummary}
      user={portalUser}
      onSignOut={handlePortalSignOut}
    >
      {isMainScreen ? (
        <div className="space-y-6">
          {/* 1. Tarjeta principal de estado / contexto */}
          <PrimaryStatusCard {...primaryCardProps} />

          {/* Aviso no intrusivo si alcanza el límite de 3 selecciones */}
          {limitFeedback && (
            <InlineFeedback
              variant="warning"
              message={limitFeedback}
              actionLabel="Entendido"
              onAction={() => setLimitFeedback('')}
            />
          )}

          {/* 2. Listado con filtros en chips */}
          <section ref={catalogSectionRef} aria-labelledby="portal-catalog-heading" className="space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="portal-catalog-heading"
                  className="text-[20px] font-bold leading-tight text-[var(--ink-primary)]"
                >
                  Destinos y programas
                </h2>
                <p className="text-[14px] text-[var(--ink-muted)]">
                  Toca una tarjeta para ver la guía completa o preselecciona directamente.
                </p>
              </div>
            </div>

            <FilterChipBar
              chips={chipsWithCounts}
              activeChipId={activeFilter}
              onSelectChip={setActiveFilter}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              totalCount={filteredDestinations.length}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />

            {/* Estado Vacío del listado filtrado */}
            {filteredDestinations.length === 0 ? (
              <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] p-6 text-center">
                <Compass
                  className="mx-auto h-10 w-10 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-[16px] font-bold text-[var(--ink-primary)]">
                  No encontramos destinos con esos filtros
                </h3>
                <p className="mt-1 text-[14px] text-[var(--ink-muted)]">
                  Prueba con otra ciudad, idioma o limpia los filtros activos para ver los 22 destinos.
                </p>
                <div className="mt-4 flex justify-center">
                  <ActionButton variant="secondary" onClick={handleClearFilters}>
                    Limpiar filtros
                  </ActionButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredDestinations.map((destination) => (
                  <SplitActionItemCard
                    key={destination.id}
                    destination={destination}
                    selected={selectedIds.includes(destination.id)}
                    onOpenDetail={setDetailDestination}
                    onToggleSelect={handleToggleSelect}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      ) : (
        /* Vistas secundarias informativas: mantenemos alcance estricto en la primera pantalla operativa */
        <section className="space-y-4">
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-[var(--brand-teal-ink)]" aria-hidden="true" />
              <div className="space-y-1.5">
                <h2 className="text-[18px] font-bold text-[var(--ink-primary)]">
                  Sección disponible en la siguiente fase
                </h2>
                <p className="text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  En esta primera entrega operativa puedes explorar destinos, revisar guías PDF y confirmar tu preselección desde <strong>Inicio</strong>.
                </p>
              </div>
            </div>
            <div className="mt-5">
              <ActionButton variant="primary" onClick={() => setActiveTab('inicio')}>
                Volver a Mi Viaje
              </ActionButton>
            </div>
          </div>
        </section>
      )}

      {/* 3. Barra fija inferior de resumen (solo en la pantalla operativa principal) */}
      {showStickySummary && (
        <StickyBottomSummary
          status={summaryStatus}
          selectedItems={selectedDestinations}
          errorMessage={submitError}
          onInspectSummary={handleOpenConfirmSheet}
          onPrimaryAction={handleOpenConfirmSheet}
          primaryLabel="Confirmar plan"
        />
      )}

      {/* 4. Bottom Sheet / Modal de detalle de destino */}
      <DetailBottomSheet
        isOpen={Boolean(detailDestination)}
        onClose={() => setDetailDestination(null)}
        title={detailDestination ? `${detailDestination.city}` : ''}
        subtitle={
          detailDestination
            ? `${detailDestination.flag} ${detailDestination.country} · ${detailDestination.language}`
            : ''
        }
        footer={
          detailDestination && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`/pdfs/${encodeURIComponent(detailDestination.guide)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--brand-blue)] px-4 text-[14px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--brand-blue)]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Guía PDF</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {detailDestination.availability === 'closed' ? (
                <a
                  href={`https://wa.me/573118572469?text=${encodeURIComponent(
                    `Hola, vi en el portal que ${detailDestination.city} tiene cupo cerrado actualmente. ¿Qué próximas fechas tienen disponibles?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--action-primary)] px-4 text-[15px] font-bold text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
                >
                  Consultar próximas fechas
                </a>
              ) : (
                <ActionButton
                  variant={selectedIds.includes(detailDestination.id) ? 'confirmed' : 'primary'}
                  className="flex-1"
                  onClick={() => {
                    handleToggleSelect(detailDestination);
                    setDetailDestination(null);
                  }}
                >
                  {selectedIds.includes(detailDestination.id)
                    ? 'Quitar de mi plan'
                    : 'Agregar a mi plan'}
                </ActionButton>
              )}
            </div>
          )
        }
      >
        {detailDestination && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-subtle)]">
              <Image
                src={detailDestination.image}
                alt={`${detailDestination.city}, ${detailDestination.country}`}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>

            {detailDestination.availability === 'closed' && (
              <InlineFeedback
                variant="closed"
                title="Cupo cerrado para el periodo actual"
                message={detailDestination.closedReason}
              />
            )}

            <p className="text-[15px] leading-relaxed text-[var(--ink-body)]">
              {detailDestination.description}
            </p>

            <div className="grid grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-3.5 text-[13px]">
              <div>
                <p className="font-medium text-[var(--ink-muted)]">Duración mínima</p>
                <p className="tabular-nums mt-0.5 font-bold text-[var(--ink-primary)]">
                  Desde {detailDestination.minWeeks} semanas
                </p>
              </div>
              <div>
                <p className="font-medium text-[var(--ink-muted)]">Disponibilidad</p>
                <p className="mt-0.5 font-bold text-[var(--ink-primary)]">
                  {detailDestination.nextIntake}
                </p>
              </div>
            </div>

            {detailDestination.highlights?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-[14px] font-bold text-[var(--ink-primary)]">
                  Qué incluye esta experiencia
                </h3>
                <ul className="space-y-1.5 text-[14px] text-[var(--ink-body)]">
                  {detailDestination.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[var(--brand-teal-ink)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {detailDestination.guide30 && (
              <div className="rounded-[var(--radius-md)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] p-3.5">
                <p className="text-[13px] font-semibold text-[var(--status-info-ink)]">
                  Programa exclusivo 30+ disponible en {detailDestination.city}
                </p>
                <a
                  href={`/pdfs/${encodeURIComponent(detailDestination.guide30)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[48px] items-center gap-1.5 text-[14px] font-bold text-[var(--status-info-ink)] underline underline-offset-4"
                >
                  <span>Abrir guía PDF del programa 30+</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </DetailBottomSheet>

      {/* 5. Bottom Sheet / Modal de resumen y confirmación del plan */}
      <DetailBottomSheet
        isOpen={isConfirmSheetOpen}
        onClose={() => setIsConfirmSheetOpen(false)}
        title={
          planStatus === 'confirmed'
            ? 'Preselección confirmada'
            : 'Resumen de tu preselección'
        }
        subtitle={`${selectedDestinations.length} ${selectedDestinations.length === 1 ? 'destino elegido' : 'destinos elegidos'} · International Travel Languages`}
        footer={
          planStatus === 'confirmed' ? (
            <ActionButton
              variant="primary"
              fullWidth
              onClick={() => setIsConfirmSheetOpen(false)}
            >
              Listo, volver a Mi Viaje
            </ActionButton>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row">
              <ActionButton
                variant="secondary"
                onClick={() => setIsConfirmSheetOpen(false)}
                className="sm:w-auto"
              >
                Seguir explorando
              </ActionButton>
              <ActionButton
                type="submit"
                form="portal-confirm-plan-form"
                variant="primary"
                loading={planStatus === 'loading'}
                disabled={selectedDestinations.length === 0}
                className="flex-1"
              >
                {planStatus === 'loading' ? 'Guardando...' : 'Confirmar y solicitar cotización'}
              </ActionButton>
            </div>
          )
        }
      >
        {planStatus === 'confirmed' ? (
          <div className="space-y-4">
            <InlineFeedback
              variant="success"
              title="¡Recibimos tu plan!"
              message="Tu asesor revisará tus destinos seleccionados y te compartirá el desglose de semanas y opciones de alojamiento."
            />
            <ul className="space-y-2">
              {selectedDestinations.map((dest) => (
                <li
                  key={dest.id}
                  className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3.5 py-3 text-[14px]"
                >
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {dest.flag} {dest.city} · {dest.language}
                  </span>
                  <span className="text-[12px] font-semibold text-[var(--status-success-ink)]">
                    Confirmado
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Destinos seleccionados con opción rápida de quitar */}
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[var(--ink-muted)]">
                Destinos en tu plan (máx. {MAX_SELECTIONS})
              </p>
              {selectedDestinations.length === 0 ? (
                <InlineFeedback
                  variant="info"
                  message="Aún no tienes destinos preseleccionados. Cierra esta ventana y elige al menos uno."
                />
              ) : (
                <ul className="space-y-2">
                  {selectedDestinations.map((dest) => (
                    <li
                      key={dest.id}
                      className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] pl-3.5 pr-1.5 py-1.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-[var(--ink-primary)]">
                          {dest.flag} {dest.city}
                        </p>
                        <p className="truncate text-[12px] text-[var(--ink-muted)]">
                          {dest.country} · {dest.language}
                          {dest.guide30 ? ' · Opción 30+' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleSelect(dest)}
                        aria-label={`Quitar ${dest.city} de tu plan`}
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-white hover:text-[var(--status-danger-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {formError && <InlineFeedback variant="error" message={formError} />}
            {submitError && <InlineFeedback variant="error" message={submitError} />}

            {/* Formulario corto accesible (>= 16px para evitar auto-zoom iOS) */}
            <form id="portal-confirm-plan-form" onSubmit={handleConfirmPlan} className="space-y-3.5">
              <div>
                <label
                  htmlFor="portal-applicant-name"
                  className="mb-1 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Nombre completo
                </label>
                <input
                  id="portal-applicant-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={applicantForm.name}
                  onChange={(e) =>
                    setApplicantForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Ej. Laura Gómez"
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-applicant-email"
                  className="mb-1 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Correo electrónico
                </label>
                <input
                  id="portal-applicant-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={applicantForm.email}
                  onChange={(e) =>
                    setApplicantForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="tu@correo.com"
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-applicant-month"
                  className="mb-1 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Mes estimado de viaje (opcional)
                </label>
                <select
                  id="portal-applicant-month"
                  value={applicantForm.startMonth}
                  onChange={(e) =>
                    setApplicantForm((prev) => ({ ...prev, startMonth: e.target.value }))
                  }
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                >
                  <option value="">Aún estoy definiendo fecha</option>
                  {upcomingMonths.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>
            </form>
          </div>
        )}
      </DetailBottomSheet>
    </PortalAppShell>
  );
}
