import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

// Barra promocional estática (NO sticky) para evitar doble barra fija en móvil
const AnnouncementBar = () => (
  <div className="bg-[var(--brand-blue)] text-[13px] font-medium text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center">
      <span className="inline-flex items-center gap-1.5 text-white/95">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--action-primary)]" aria-hidden="true" />
        <span>Asesoría gratuita y beneficios exclusivos 2026 para estudiar en el extranjero.</span>
      </span>
      <a
        href="#cotiza"
        className="inline-flex items-center gap-1 font-bold text-[var(--action-primary)] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
      >
        <span>Cotizar ahora</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  </div>
);

export default AnnouncementBar;
