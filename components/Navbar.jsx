'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, MessageCircle } from 'lucide-react';
import InternationalTravelLogo from '@/components/InternationalTravelLogo';

const WHATSAPP_GENERAL_URL =
  'https://wa.me/573118572469?text=' +
  encodeURIComponent(
    '¡Hola! Quiero recibir asesoría gratuita para estudiar idiomas en el extranjero con International Travel Languages.'
  );

const NAV_LINKS = [
  { name: 'Destinos', href: '#destinos' },
  { name: 'Programas 30+', href: '#destinos-30' },
  { name: 'Acreditaciones', href: '#acreditaciones' },
  { name: 'Beneficios', href: '#beneficios' },
  { name: 'Asesoría', href: '#contactar' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header
      className={[
        'sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]/98 text-[var(--ink-primary)] backdrop-blur-sm transition-shadow',
        isScrolled ? 'shadow-[var(--shadow-card)]' : '',
      ].join(' ')}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 md:h-[72px] md:px-6">
        {/* Logo: en móvil al hacer scroll se compacta al isotipo ITL */}
        <Link
          href="/"
          aria-label="Inicio de International Travel Languages"
          className="inline-flex min-h-[48px] shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
        >
          {/* Desktop siempre logo completo; móvil solo arriba */}
          <span className={isScrolled ? 'hidden md:block' : 'block'}>
            <InternationalTravelLogo className="w-[172px] sm:w-[205px]" priority />
          </span>

          {/* Móvil al hacer scroll: isotipo compacto */}
          {isScrolled && (
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-canvas)] md:hidden">
              <Image
                src="/Logo ITL.png"
                alt="International Travel Languages"
                width={34}
                height={34}
                className="object-contain"
                priority
              />
            </span>
          )}
        </Link>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--brand-teal-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Acciones derechas: 1 solo CTA primario (#38b7b0) + WhatsApp secundario */}
        <div className="flex items-center gap-2">
          {/* WhatsApp compacto en móvil al scrollear y botón outline en desktop */}
          <a
            href={WHATSAPP_GENERAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hablar por WhatsApp con un asesor"
            className={[
              'min-h-[48px] min-w-[48px] items-center justify-center gap-1.5 rounded-full border border-[var(--brand-blue)] text-[14px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--brand-blue)]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
              isScrolled ? 'inline-flex px-3 md:px-4' : 'hidden md:inline-flex md:px-4',
            ].join(' ')}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          {/* CTA Primario único */}
          <a
            href="#cotiza"
            className={[
              'min-h-[48px] items-center justify-center rounded-full bg-[var(--action-primary)] px-4 text-[14px] font-bold text-[var(--action-on-primary)] transition-colors hover:bg-[var(--action-primary-hover)] active:bg-[var(--action-primary-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)] sm:px-5 sm:text-[15px]',
              isScrolled ? 'inline-flex' : 'hidden sm:inline-flex',
            ].join(' ')}
          >
            Cotizar
          </a>

          {/* Botón hamburguesa móvil >= 48x48 */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-public-nav"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)] md:hidden"
          >
            {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {isMenuOpen && (
        <div
          id="mobile-public-nav"
          className="border-t border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 pb-5 pt-3 shadow-[var(--shadow-sheet)] md:hidden"
        >
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex min-h-[48px] items-center rounded-[var(--radius-sm)] px-3 text-[16px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4">
            <a
              href="#cotiza"
              onClick={() => setIsMenuOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--action-primary)] px-5 text-[15px] font-bold text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)]"
            >
              Cotizar mi programa
            </a>
            <a
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[var(--brand-blue)] px-5 text-[15px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--brand-blue)]/5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Hablar por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
