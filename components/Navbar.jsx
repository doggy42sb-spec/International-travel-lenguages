// /components/Navbar.jsx
'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link'; // Usar Link de Next.js para navegación interna
import InternationalTravelLogo from '@/components/InternationalTravelLogo';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Valle', href: '#valle' },
    { name: 'Destinos', href: '#destinos' },
    { name: 'Empezar', href: '#empezar' },
    { name: 'Contactar', href: '#contactar' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white text-[var(--brand-blue)] shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" aria-label="Volver al inicio de International Travel Languages" className="shrink-0">
          <InternationalTravelLogo className="w-[190px] sm:w-[220px]" priority />
        </Link>



        <nav className="hidden md:flex items-center space-x-6 shrink-0">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="font-medium transition-colors hover:text-brand-blue hover:underline hover:decoration-brand-teal hover:decoration-2 hover:underline-offset-4">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Botones a la derecha */}
        <div className="flex items-center space-x-4">
          <a href="#cotiza" className="hidden sm:block rounded-full bg-brand-teal px-6 py-2 font-bold text-brand-blue transition-colors hover:brightness-95">
            Cotiza
          </a>
          {/* Botón del menú móvil (solo visible en móvil) */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[var(--brand-blue)]">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable para Móvil */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 pb-4">
          <nav className="flex flex-col space-y-4 pt-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-brand-blue hover:underline hover:decoration-brand-teal hover:decoration-2 hover:underline-offset-4" onClick={() => setIsMenuOpen(false)}>
                {link.name}
              </a>
            ))}
            <a href="#cotiza" className="w-full rounded-full bg-brand-teal px-4 py-2 text-center font-bold text-brand-blue transition-colors hover:brightness-95" onClick={() => setIsMenuOpen(false)}>
              Cotiza ahora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
