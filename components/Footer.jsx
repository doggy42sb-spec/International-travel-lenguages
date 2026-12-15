import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Download, MessageCircle } from 'lucide-react';
import InternationalTravelLogo from '@/components/InternationalTravelLogo';

const SOCIAL_LINKS = [
  {
    icon: Facebook,
    href: 'https://web.facebook.com/kaplanvalle',
    name: 'Facebook',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/kaplan.international.valle/',
    name: 'Instagram',
  },
];

const FOOTER_SECTIONS = [
  {
    title: 'Programas',
    links: [
      { name: 'Inglés General e Intensivo', href: '#cotiza' },
      { name: 'Programas 30+', href: '#destinos-30' },
      { name: 'Francés y Alemán', href: '#destinos' },
      { name: 'Preparación de Exámenes', href: '#contactar' },
    ],
  },
  {
    title: 'Destinos',
    links: [
      { name: 'Estados Unidos', href: '#destinos' },
      { name: 'Reino Unido', href: '#destinos' },
      { name: 'Canadá y Malta', href: '#destinos' },
      { name: 'Francia, Alemania y Suiza', href: '#destinos' },
    ],
  },
  {
    title: 'International Travel Languages',
    links: [
      { name: 'Acreditaciones y afiliaciones', href: '#acreditaciones' },
      { name: 'Beneficios y acompañamiento', href: '#beneficios' },
      { name: 'Solicitar asesoría gratuita', href: '#contactar' },
      { name: 'Cotizador rápido', href: '#cotiza' },
    ],
  },
];

const WHATSAPP_FOOTER_URL =
  'https://wa.me/573118572469?text=' +
  encodeURIComponent(
    'Hola, quiero recibir asesoría sobre los programas de idiomas en el extranjero.'
  );

export default function Footer() {
  return (
    <footer
      className="bg-[var(--brand-blue)] text-white"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        {/* Cabecera superior con logo y redes */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
          <Link
            href="/"
            aria-label="International Travel Languages, inicio"
            className="rounded-[var(--radius-sm)] bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
          >
            <InternationalTravelLogo className="w-[210px] sm:w-[240px]" />
          </Link>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ icon: Icon, href, name }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:border-[var(--action-primary)] hover:text-[var(--action-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
            <a
              href={WHATSAPP_FOOTER_URL}
              aria-label="WhatsApp International Travel Languages"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:border-[var(--action-primary)] hover:text-[var(--action-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Enlaces y descarga de catálogo */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-[15px] font-bold text-white">{section.title}</h3>
              <ul className="mt-3 space-y-1">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-[14px] text-white/80 transition-colors hover:text-[var(--action-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-[15px] font-bold text-white">Catálogo 2026</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-white/80">
              Descarga la guía general de cursos para Latinoamérica o consulta el PDF de cada ciudad en el catálogo.
            </p>
            <a
              href="/kaplan-adult-courses-2026-latam.pdf"
              download="Catalogo-Cursos-2026-International-Travel-Languages.pdf"
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--action-primary)] px-4 text-[14px] font-bold text-[var(--action-on-primary)] transition-colors hover:bg-[var(--action-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Descargar catálogo PDF</span>
            </a>
          </div>
        </div>

        {/* Pie legal */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-[12px] text-white/70 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} International Travel Languages. Todos los derechos reservados.
          </p>
          <a
            href="#contactar"
            className="inline-flex min-h-[44px] items-center text-white/80 underline underline-offset-4 hover:text-[var(--action-primary)]"
          >
            Contacto y atención al estudiante
          </a>
        </div>
      </div>
    </footer>
  );
}
