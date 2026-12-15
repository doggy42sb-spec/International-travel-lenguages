'use client';

import React from 'react';
import Image from 'next/image';
import { Globe, Download, CheckCircle2, MessageCircle } from 'lucide-react';

const WHATSAPP_BENEFITS_URL =
  'https://wa.me/573118572469?text=' +
  encodeURIComponent(
    'Hola, quiero conocer los beneficios y el catálogo de programas 2026 de International Travel Languages.'
  );

const PROGRAM_BENEFITS = [
  'Asesoría personalizada online o presencial adaptada a tus metas académicas y presupuesto.',
  'Orientación paso a paso en elección de escuela, matrícula, alojamiento y preparación de visa.',
  'Catálogo actualizado 2026 con programas de idiomas para adultos 16+ y 30+.',
];

export default function ValleActivations() {
  return (
    <section
      id="beneficios"
      aria-labelledby="beneficios-heading"
      className="scroll-mt-20 py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)] md:grid md:grid-cols-12">
          {/* Contenido editorial */}
          <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7 md:p-10">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-3 py-1 text-[12px] font-bold text-[var(--status-info-ink)]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Beneficios y acompañamiento</span>
            </span>

            <h2
              id="beneficios-heading"
              className="mt-3 text-[24px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[30px]"
            >
              Acompañamiento real de principio a fin
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
              Prepara tu viaje de idiomas con el respaldo de International Travel Languages y accede al catálogo actualizado de cursos internacionales 2026.
            </p>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[var(--ink-body)]">
              {PROGRAM_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-teal-ink)]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/kaplan-adult-courses-2026-latam.pdf"
                download="Catalogo-Cursos-2026-International-Travel-Languages.pdf"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--action-primary)] px-6 text-[15px] font-bold text-[var(--action-on-primary)] transition-colors hover:bg-[var(--action-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Descargar catálogo 2026 (PDF)</span>
              </a>

              <a
                href={WHATSAPP_BENEFITS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--brand-blue)] px-5 text-[14px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--brand-blue)]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Agendar asesoría gratuita</span>
              </a>
            </div>
          </div>

          {/* Panel visual limpio */}
          <div className="relative flex min-h-[220px] items-end p-6 md:col-span-5 md:min-h-full">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/bg-cali-kaplan.png')" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0a2351]/90 via-[#0a2351]/45 to-[#0a2351]/20"
            />

            <div className="relative z-10 flex items-center gap-3 rounded-[var(--radius-md)] border border-white/20 bg-white/95 p-3.5 shadow-md backdrop-blur-sm">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--surface-canvas)] p-1">
                <Image
                  src="/Logo ITL.png"
                  alt="Logo International Travel Languages"
                  width={42}
                  height={42}
                  className="object-contain"
                />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-[var(--ink-primary)]">
                  International Travel Languages
                </p>
                <p className="text-[12px] font-medium text-[var(--ink-muted)]">
                  Asesoría internacional · Programas 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
