'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Mail,
} from 'lucide-react';
import { DESTINATIONS } from '@/lib/destinations';
import FilterChipBar from '@/components/portal/FilterChipBar';
import DetailBottomSheet from '@/components/portal/DetailBottomSheet';
import ActionButton from '@/components/portal/ActionButton';

const PUBLIC_FILTER_CHIPS = [
  { id: 'all', label: 'Todos' },
  { id: '30plus', label: 'Programa 30+' },
  { id: 'Inglés', label: 'Inglés' },
  { id: 'Francés', label: 'Francés' },
  { id: 'Alemán', label: 'Alemán' },
  { id: 'Estados Unidos', label: 'EE. UU.' },
  { id: 'Reino Unido', label: 'Reino Unido' },
  { id: 'Canadá', label: 'Canadá' },
];

export default function DestinationCard({ onQuoteDestination }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDetail, setSelectedDetail] = useState(null);

  // Permite que el enlace "Programas 30+" del Navbar active el filtro 30+ automáticamente
  useEffect(() => {
    const syncHashFilter = () => {
      if (window.location.hash === '#destinos-30') {
        setActiveFilter('30plus');
        const section = document.getElementById('destinos');
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    syncHashFilter();
    window.addEventListener('hashchange', syncHashFilter);
    return () => window.removeEventListener('hashchange', syncHashFilter);
  }, []);

  const chipsWithCounts = useMemo(() => {
    return PUBLIC_FILTER_CHIPS.map((chip) => {
      let count = DESTINATIONS.length;
      if (chip.id === '30plus') {
        count = DESTINATIONS.filter((d) => Boolean(d.guide30)).length;
      } else if (['Inglés', 'Francés', 'Alemán'].includes(chip.id)) {
        count = DESTINATIONS.filter((d) => d.language === chip.id).length;
      } else if (chip.id !== 'all') {
        count = DESTINATIONS.filter((d) => d.country === chip.id).length;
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
        dest.language === activeFilter ||
        dest.country === activeFilter;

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

  const buildWhatsAppLink = (dest) => {
    const extra30 = dest.guide30 ? ' (incluyendo opción 30+)' : '';
    const text = `Hola, me interesa estudiar ${dest.language} en ${dest.city}, ${dest.country}${extra30}. ¿Podrían enviarme más información y cotización?`;
    return `https://wa.me/573118572469?text=${encodeURIComponent(text)}`;
  };

  const handleQuoteByEmail = (dest) => {
    setSelectedDetail(null);
    onQuoteDestination?.({
      language: dest.language,
      destination: `${dest.city}, ${dest.country}`,
      is30Plus: activeFilter === '30plus' && Boolean(dest.guide30),
      source: 'catalog',
    });
  };

  return (
    <section
      id="destinos"
      aria-labelledby="destinos-heading"
      className="scroll-mt-20 bg-[var(--surface-canvas)] py-12 md:py-16"
    >
      {/* Ancla invisible para el enlace #destinos-30 del Navbar */}
      <span id="destinos-30" className="sr-only" />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Encabezado limpio (H2 semántico, sin duplicar H1 ni header) */}
        <div className="max-w-2xl">
          <p className="text-[13px] font-bold uppercase tracking-wider text-[var(--brand-teal-ink)]">
            Catálogo internacional
          </p>
          <h2
            id="destinos-heading"
            className="mt-1.5 text-[26px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[34px]"
          >
            Explora nuestros destinos
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-[16px]">
            Filtra por idioma, país o programas 30+. Toca cualquier ciudad para ver su ficha completa y guía oficial en PDF.
          </p>
        </div>

        {/* Buscador y chips de filtro P0 */}
        <div className="mt-6">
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
        </div>

        {/* Estado Vacío o Grilla de tarjetas con acción separada del detalle */}
        {filteredDestinations.length === 0 ? (
          <div className="mt-6 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] p-8 text-center">
            <Compass className="mx-auto h-10 w-10 text-[var(--ink-muted)]" aria-hidden="true" />
            <h3 className="mt-3 text-[17px] font-bold text-[var(--ink-primary)]">
              No encontramos destinos con esos filtros
            </h3>
            <p className="mt-1 text-[14px] text-[var(--ink-muted)]">
              Prueba buscando otra ciudad o limpia los filtros para explorar los 22 destinos.
            </p>
            <div className="mt-5 flex justify-center">
              <ActionButton variant="secondary" onClick={handleClearFilters}>
                Ver todos los destinos
              </ActionButton>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((dest) => {
              const has30Plus = Boolean(dest.guide30);

              return (
                <article
                  key={dest.id}
                  className="flex flex-col overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {/* ZONA A: Cuerpo dedicado al detalle (abre DetailBottomSheet) */}
                  <button
                    type="button"
                    onClick={() => setSelectedDetail(dest)}
                    aria-label={`Ver detalle y guía PDF de ${dest.city}, ${dest.country}`}
                    className="group flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--border-focus)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-subtle)]">
                      <Image
                        src={dest.image}
                        alt={`Estudiar ${dest.language} en ${dest.city}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />

                      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-semibold text-[var(--ink-primary)] shadow-xs">
                          {dest.language}
                        </span>
                        {has30Plus && (
                          <span className="rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-2.5 py-1 text-[12px] font-semibold text-[var(--status-info-ink)]">
                            30+
                          </span>
                        )}
                      </div>

                      {dest.featured && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[var(--brand-blue)] px-2.5 py-1 text-[12px] font-semibold text-white">
                          <Sparkles className="h-3.5 w-3.5 text-[var(--action-primary)]" aria-hidden="true" />
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-[12px] font-semibold text-[var(--ink-muted)]">
                        <span className="mr-1" aria-hidden="true">
                          {dest.flag}
                        </span>
                        {dest.country}
                      </p>

                      <h3 className="mt-0.5 text-[18px] font-bold leading-snug text-[var(--ink-primary)]">
                        {dest.city}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--ink-body)]">
                        {dest.description}
                      </p>

                      <div className="mt-auto flex items-center gap-1 pt-3 text-[14px] font-semibold text-[var(--brand-teal-ink)]">
                        <span>Ver detalle y guía PDF</span>
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </div>
                    </div>
                  </button>

                  {/* ZONA B: Acción independiente separada del detalle */}
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--surface-subtle)] bg-[var(--surface-card)] px-4 py-3">
                    <span className="flex min-w-0 items-center gap-1.5 text-[12px] font-semibold text-[var(--ink-muted)]">
                      <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Desde {dest.minWeeks} sem · PDF</span>
                    </span>

                    <ActionButton
                      variant="secondary"
                      onClick={() => handleQuoteByEmail(dest)}
                      className="shrink-0 px-4 text-[14px]"
                    >
                      Cotizar
                    </ActionButton>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Sheet móvil / Modal desktop de detalle del destino */}
      <DetailBottomSheet
        isOpen={Boolean(selectedDetail)}
        onClose={() => setSelectedDetail(null)}
        title={selectedDetail ? selectedDetail.city : ''}
        subtitle={
          selectedDetail
            ? `${selectedDetail.flag} ${selectedDetail.country} · ${selectedDetail.language}`
            : ''
        }
        footer={
          selectedDetail && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <ActionButton
                variant="secondary"
                onClick={() => handleQuoteByEmail(selectedDetail)}
                className="sm:w-auto"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Cotizar por correo</span>
                </span>
              </ActionButton>

              <a
                href={buildWhatsAppLink(selectedDetail)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--action-primary)] px-4 text-[15px] font-bold text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cotizar por WhatsApp</span>
              </a>
            </div>
          )
        }
      >
        {selectedDetail && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-subtle)]">
              <Image
                src={selectedDetail.image}
                alt={`Estudiar en ${selectedDetail.city}`}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>

            <p className="text-[15px] leading-relaxed text-[var(--ink-body)]">
              {selectedDetail.description}
            </p>

            <div className="grid grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-3.5 text-[13px]">
              <div>
                <p className="font-medium text-[var(--ink-muted)]">Duración mínima</p>
                <p className="tabular-nums mt-0.5 font-bold text-[var(--ink-primary)]">
                  Desde {selectedDetail.minWeeks} semanas
                </p>
              </div>
              <div>
                <p className="font-medium text-[var(--ink-muted)]">Idioma</p>
                <p className="mt-0.5 font-bold text-[var(--ink-primary)]">
                  {selectedDetail.language}
                </p>
              </div>
            </div>

            {selectedDetail.highlights?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-[14px] font-bold text-[var(--ink-primary)]">
                  Puntos destacados
                </h3>
                <ul className="space-y-1.5 text-[14px] text-[var(--ink-body)]">
                  {selectedDetail.highlights.map((item) => (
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

            {/* Descarga directa de guías PDF oficiales */}
            <div className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/60 p-3.5">
              <p className="text-[13px] font-bold text-[var(--ink-primary)]">
                Guías oficiales de la escuela
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={`/pdfs/${encodeURIComponent(selectedDetail.guide)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[14px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[var(--brand-teal-ink)]" aria-hidden="true" />
                    <span>Guía general de {selectedDetail.city} (PDF)</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                </a>

                {selectedDetail.guide30 && (
                  <a
                    href={`/pdfs/${encodeURIComponent(selectedDetail.guide30)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-between rounded-[var(--radius-sm)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-3.5 text-[14px] font-semibold text-[var(--status-info-ink)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>Guía Programa 30+ en {selectedDetail.city} (PDF)</span>
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </DetailBottomSheet>
    </section>
  );
}
