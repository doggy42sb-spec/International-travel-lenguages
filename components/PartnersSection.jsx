import React from 'react';
import { ExternalLink, FileText, Handshake } from 'lucide-react';
import { PARTNERS } from '@/lib/partners';

export default function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] bg-[var(--surface-canvas)] py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider text-[var(--brand-teal-ink)]">
              <Handshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Escuelas aliadas oficiales</span>
            </span>
            <h2
              id="partners-heading"
              className="mt-1 text-[24px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[28px]"
            >
              Nuestros partners internacionales
            </h2>
          </div>
          <p className="max-w-xl text-[14px] leading-relaxed text-[var(--ink-muted)]">
            Trabajamos directamente con dos redes educativas líderes para ofrecerte programas de inglés, francés y alemán con respaldo oficial.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PARTNERS.map((partner) => (
            <article
              key={partner.id}
              className="flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-md transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Banner superior de alto impacto con el color insignia de cada partner */}
              <div
                style={partner.bannerStyle}
                className="relative flex min-h-[124px] flex-col justify-between gap-4 px-5 py-5 sm:min-h-[136px] sm:px-6 sm:py-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-bold tracking-wide uppercase ${partner.badgeClassName}`}
                  >
                    {partner.badge}
                  </span>
                </div>

                <div className="flex items-center py-1">
                  <img
                    src={partner.logo}
                    alt={partner.logoAlt}
                    className={`${partner.logoClassName} max-w-full object-contain`}
                  />
                </div>
              </div>

              {/* Cuerpo informativo */}
              <div className="flex-1 p-5 sm:p-6">
                <p className={`text-[12px] font-extrabold uppercase tracking-wide ${partner.roleClassName}`}>
                  {partner.role}
                </p>

                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-body)]">
                  {partner.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {partner.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3 py-1 text-[12px] font-semibold text-[var(--ink-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Acciones con identidad del partner + slot listo para documento PDF */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--surface-subtle)] bg-[var(--surface-card)] px-5 py-4 sm:px-6">
                <a
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${partner.primaryBtnClassName}`}
                >
                  <span>Sitio oficial</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                {partner.documentUrl && (
                  <a
                    href={partner.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${partner.docBtnClassName}`}
                  >
                    <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{partner.documentLabel}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
