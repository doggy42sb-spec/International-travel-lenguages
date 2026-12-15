'use client';

import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Globe,
  BookOpen,
  Award,
  MessageCircle,
  Mail,
  Check,
} from 'lucide-react';
import ActionButton from '@/components/portal/ActionButton';
import InlineFeedback from '@/components/portal/InlineFeedback';
import { DESTINATIONS } from '@/lib/destinations';

const LANGUAGE_COUNTRIES = {
  Inglés: ['Estados Unidos', 'Reino Unido', 'Canadá', 'Malta'],
  Francés: ['Francia', 'Suiza'],
  Alemán: ['Alemania'],
};

const ALL_COUNTRIES = [
  'Estados Unidos',
  'Reino Unido',
  'Canadá',
  'Malta',
  'Francia',
  'Alemania',
  'Suiza',
];

function getDynamicMonths() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('es-CO', {
    month: 'long',
    year: 'numeric',
  });
  const list = [];
  for (let i = 1; i <= 10; i += 1) {
    const date = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const label = formatter.format(date);
    list.push(label.charAt(0).toUpperCase() + label.slice(1));
  }
  list.push('Más adelante');
  return list;
}

export default function HeroSection({ onSelectFormQuote }) {
  const [formData, setFormData] = useState({
    profile: '16+',
    course: '',
    destination: '',
    startMonth: '',
  });
  const [validationError, setValidationError] = useState('');

  const upcomingMonths = useMemo(() => getDynamicMonths(), []);

  const availableCountries = useMemo(() => {
    if (formData.course && LANGUAGE_COUNTRIES[formData.course]) {
      return LANGUAGE_COUNTRIES[formData.course];
    }
    return ALL_COUNTRIES;
  }, [formData.course]);

  const handleLanguageChange = (e) => {
    const nextCourse = e.target.value;
    const validCountries = LANGUAGE_COUNTRIES[nextCourse] || ALL_COUNTRIES;
    setValidationError('');
    setFormData((prev) => ({
      ...prev,
      course: nextCourse,
      destination: validCountries.includes(prev.destination) ? prev.destination : '',
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValidationError('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateSelections = () => {
    if (!formData.course || !formData.destination || !formData.startMonth) {
      setValidationError(
        'Selecciona idioma, destino y mes estimado para armar tu cotización.'
      );
      return false;
    }
    return true;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validateSelections()) return;

    const programLabel =
      formData.profile === '30+' ? 'Adultos 30+' : 'Adultos 16+';
    const message = `¡Hola! Me interesa estudiar en el extranjero con International Travel Languages 🌎\n\n👤 Programa: ${programLabel}\n📚 Idioma: ${formData.course}\n📍 Destino: ${formData.destination}\n📅 Inicio estimado: ${formData.startMonth}\n\n¿Podrían enviarme una cotización?`;
    const whatsappURL = `https://wa.me/573118572469?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    setValidationError('');
    onSelectFormQuote?.({
      language: formData.course || '',
      destination: formData.destination || '',
      startMonth: formData.startMonth || '',
      is30Plus: formData.profile === '30+',
      source: 'hero',
    });
  };

  const uniqueCountriesCount = useMemo(
    () => new Set(DESTINATIONS.map((d) => d.country)).size,
    []
  );

  return (
    <>
      <section
        id="empezar"
        className="relative overflow-hidden bg-[var(--brand-blue)] text-white"
      >
        {/* Fondo fotográfico con contraste editorial fuerte */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/banner-kaplan-valle-web.webp')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a2351]/92 via-[#0a2351]/84 to-[#0a2351]/94 md:bg-gradient-to-r md:from-[#0a2351]/95 md:via-[#0a2351]/85 md:to-[#0a2351]/72" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-10 md:px-6 md:pb-16 md:pt-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white">
              <Globe className="h-4 w-4 text-[var(--action-primary)]" aria-hidden="true" />
              <span>Programas internacionales · Asesoría gratuita</span>
            </span>

            <h1 className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[42px] md:text-[52px]">
              Estudia idiomas en el extranjero con acompañamiento real
            </h1>

            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-white/90 sm:text-[18px]">
              Compara 22 ciudades en América y Europa para aprender inglés, francés o alemán. Recibe guías oficiales y tu cotización personalizada gratis.
            </p>
          </div>

          {/* Tarjeta de Cotización Híbrida */}
          <form
            id="cotiza"
            onSubmit={handleWhatsAppSubmit}
            noValidate
            className="mt-8 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 text-[var(--ink-body)] shadow-xl sm:p-6"
          >
            {/* Selector de perfil 16+ / 30+ en chips táctiles */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="text-[14px] font-bold text-[var(--ink-primary)]">
                  Arma tu cotización rápida
                </p>
                <p className="text-[13px] text-[var(--ink-muted)]">
                  Elige tu perfil y destino para recibir opciones y precios 2026.
                </p>
              </div>

              <div
                role="group"
                aria-label="Perfil del programa"
                className="flex flex-wrap gap-2"
              >
                {[
                  { id: '16+', label: 'Adultos 16+' },
                  { id: '30+', label: 'Programa 30+' },
                ].map((option) => {
                  const active = formData.profile === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, profile: option.id }))
                      }
                      className={[
                        'inline-flex min-h-[48px] items-center gap-1.5 rounded-full border px-4 text-[14px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                        active
                          ? 'border-[var(--brand-blue)] bg-[var(--brand-blue)] text-white'
                          : 'border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]',
                      ].join(' ')}
                    >
                      {active && <Check className="h-4 w-4" aria-hidden="true" />}
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 campos principales >= 48px y >= 16px */}
            <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-4 md:items-end">
              <div>
                <label
                  htmlFor="hero-course"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Idioma
                </label>
                <select
                  id="hero-course"
                  name="course"
                  value={formData.course}
                  onChange={handleLanguageChange}
                  required
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                >
                  <option value="">Selecciona un idioma</option>
                  <option value="Inglés">Inglés</option>
                  <option value="Francés">Francés</option>
                  <option value="Alemán">Alemán</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-destination"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  País destino
                </label>
                <select
                  id="hero-destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                >
                  <option value="">Selecciona un país</option>
                  {availableCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-start-month"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Inicio estimado
                </label>
                <select
                  id="hero-start-month"
                  name="startMonth"
                  value={formData.startMonth}
                  onChange={handleChange}
                  required
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                >
                  <option value="">Selecciona un mes</option>
                  {upcomingMonths.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>

              {/* Único CTA primario en el hero */}
              <div>
                <ActionButton type="submit" variant="primary" fullWidth>
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Cotizar por WhatsApp</span>
                  </span>
                </ActionButton>
              </div>
            </div>

            {validationError && (
              <div className="mt-4">
                <InlineFeedback variant="error" message={validationError} />
              </div>
            )}

            {/* Alternativa híbrida hacia el formulario Supabase */}
            <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-[var(--surface-subtle)] pt-3.5 sm:flex-row sm:items-center">
              <p className="text-[13px] text-[var(--ink-muted)]">
                Sin compromiso · Respuesta personalizada en menos de 24 horas.
              </p>
              <button
                type="button"
                onClick={handleEmailFallback}
                className="inline-flex min-h-[48px] items-center gap-1.5 text-[14px] font-semibold text-[var(--brand-teal-ink)] underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Prefiero recibir cotización por correo</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Barra de confianza inmediatamente debajo del Hero */}
      <section
        aria-label="Cifras de programas disponibles"
        className="border-b border-[var(--border-subtle)] bg-[var(--surface-card)]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4 md:gap-6 md:px-6 md:py-7">
          {[
            {
              Icon: MapPin,
              value: `${DESTINATIONS.length}`,
              label: 'Ciudades destino',
              hint: 'Con guía PDF oficial',
            },
            {
              Icon: Globe,
              value: `${uniqueCountriesCount}`,
              label: 'Países',
              hint: 'América y Europa',
            },
            {
              Icon: BookOpen,
              value: '3',
              label: 'Idiomas',
              hint: 'Inglés, francés y alemán',
            },
            {
              Icon: Award,
              value: '16+ / 30+',
              label: 'Programas',
              hint: 'Jóvenes y adultos',
            },
          ].map(({ Icon, value, label, hint }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] border border-[var(--border-subtle)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="tabular-nums text-[20px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[22px]">
                  {value}
                </p>
                <p className="text-[13px] font-semibold text-[var(--ink-primary)]">
                  {label}
                </p>
                <p className="text-[12px] text-[var(--ink-muted)]">{hint}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
