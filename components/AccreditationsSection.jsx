'use client';

import React, { useState } from 'react';
import { ShieldCheck, Check, GraduationCap, HeartHandshake, Home } from 'lucide-react';

const ENGLISH_ACCREDITATIONS = [
  { name: 'ACCET', scope: 'EE. UU. · Educación continua' },
  { name: 'British Council', scope: 'Reino Unido · Enseñanza de inglés' },
  { name: 'English UK', scope: 'Reino Unido · Miembro oficial' },
  { name: 'Languages Canada', scope: 'Canadá · Calidad idiomática' },
  { name: 'EnglishUSA', scope: 'EE. UU. · Programas de inglés' },
  { name: 'English Education Ireland', scope: 'Irlanda · Educación internacional' },
  { name: 'ACELS', scope: 'Irlanda · Estándar de inglés' },
  { name: 'ELT Council / Online', scope: 'Malta · Regulación ELT' },
  { name: 'NAFSA', scope: 'Educación internacional' },
  { name: 'TESOL', scope: 'Asociación internacional' },
  { name: 'NYS ED', scope: 'Nueva York · Depto. de Educación' },
  { name: 'Qualiopi / MCF', scope: 'Europa · Certificación de calidad' },
];

const FRENCH_GERMAN_ACCREDITATIONS = [
  { name: 'Eaquals', scope: 'Europa · Excelencia en idiomas' },
  { name: 'Label Qualité FLE', scope: 'Francia · Francés lengua extranjera' },
  { name: 'FaDaf', scope: 'Alemania · Alemán académico' },
  { name: 'France Éducation Int.', scope: 'Francia · Certificación oficial' },
  { name: 'Campus France', scope: 'Francia · Promoción académica' },
  { name: 'telc Language Tests', scope: 'Alemania / Europa · Exámenes' },
  { name: 'Erasmus+', scope: 'Unión Europea · Movilidad' },
  { name: 'Bildungsurlaub.de', scope: 'Alemania · Formación reconocida' },
  { name: 'FSEP / VSP', scope: 'Suiza · Escuelas privadas' },
  { name: 'TOEIC', scope: 'Evaluación internacional' },
  { name: 'CSN', scope: 'Reconocimiento internacional' },
  { name: 'Les Experts FLE', scope: 'Francia · Red pedagógica FLE' },
];

const QUALITY_PILLARS = [
  { Icon: GraduationCap, label: 'Estándares académicos auditados' },
  { Icon: HeartHandshake, label: 'Atención y acompañamiento al estudiante' },
  { Icon: Home, label: 'Alojamiento verificado en destino' },
];

const TABS = [
  { id: 'english', label: 'Inglés', count: ENGLISH_ACCREDITATIONS.length },
  { id: 'fr-de', label: 'Francés y Alemán*', count: FRENCH_GERMAN_ACCREDITATIONS.length },
  {
    id: 'all',
    label: 'Todas',
    count: ENGLISH_ACCREDITATIONS.length + FRENCH_GERMAN_ACCREDITATIONS.length,
  },
];

export default function AccreditationsSection() {
  const [activeTab, setActiveTab] = useState('english');

  const showEnglish = activeTab === 'english' || activeTab === 'all';
  const showFrDe = activeTab === 'fr-de' || activeTab === 'all';

  return (
    <section
      id="acreditaciones"
      aria-labelledby="acreditaciones-heading"
      className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--surface-card)] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Cabecera editorial */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3 py-1 text-[12px] font-bold text-[var(--ink-primary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand-teal-ink)]" aria-hidden="true" />
              <span>La calidad es nuestra política</span>
            </span>

            <h2
              id="acreditaciones-heading"
              className="mt-3 text-[26px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[34px]"
            >
              Acreditaciones y afiliaciones
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-body)] sm:text-[16px]">
              Nuestras escuelas aliadas son evaluadas por entidades de acreditación reconocidas a nivel internacional y cumplen rigurosos estándares en <strong>educación, atención y alojamiento</strong>. Elijas el destino que elijas, cuentas con respaldo real dentro y fuera del aula.
            </p>
          </div>

          {/* 3 pilares de calidad */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {QUALITY_PILLARS.map(({ Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3.5 py-2.5"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold text-[var(--ink-primary)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filtros en chips P0 (touch targets >= 48px, gap >= 8px) */}
        <div
          role="group"
          aria-label="Filtrar acreditaciones por idioma"
          className="mt-7 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'inline-flex min-h-[48px] items-center gap-1.5 rounded-full border px-4 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                  isActive
                    ? 'border-[var(--brand-blue)] bg-[var(--brand-blue)] font-semibold text-white'
                    : 'border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]',
                ].join(' ')}
              >
                {isActive && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span>{tab.label}</span>
                <span
                  className={[
                    'tabular-nums text-[12px]',
                    isActive ? 'text-white/85' : 'text-[var(--ink-muted)]',
                  ].join(' ')}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Listados por categoría */}
        <div className="mt-6 space-y-8">
          {showEnglish && (
            <div>
              <h3 className="text-[16px] font-bold uppercase tracking-wide text-[var(--ink-primary)]">
                Acreditaciones de Inglés
              </h3>
              <ul className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {ENGLISH_ACCREDITATIONS.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-3.5"
                  >
                    <p className="text-[14px] font-extrabold leading-snug text-[var(--ink-primary)] sm:text-[15px]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-[var(--ink-muted)]">
                      {item.scope}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showFrDe && (
            <div>
              <h3 className="text-[16px] font-bold uppercase tracking-wide text-[var(--ink-primary)]">
                Acreditaciones Francesas y Alemanas*
              </h3>
              <ul className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {FRENCH_GERMAN_ACCREDITATIONS.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-3.5"
                  >
                    <p className="text-[14px] font-extrabold leading-snug text-[var(--ink-primary)] sm:text-[15px]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-[var(--ink-muted)]">
                      {item.scope}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Nota legal fiel al brochure */}
        <p className="mt-6 text-[12px] leading-relaxed text-[var(--ink-muted)]">
          *Ciertas acreditaciones solo se aplican a escuelas específicas siguiendo la recomendación de las autoridades locales.
        </p>
      </div>
    </section>
  );
}
