'use client';

import React, { useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { MessageCircle, X, MapPin } from 'lucide-react';
import ActionButton from '@/components/portal/ActionButton';
import InlineFeedback from '@/components/portal/InlineFeedback';

export default function ContactFormSupabase({ prefillQuote, onClearPrefill }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(''); // 'success' | 'error' | ''
  const [validationError, setValidationError] = useState('');

  const prefillLabel = useMemo(() => {
    if (!prefillQuote) return '';
    const parts = [];
    if (prefillQuote.destination) parts.push(prefillQuote.destination);
    if (prefillQuote.language) parts.push(prefillQuote.language);
    if (prefillQuote.is30Plus) parts.push('Programa 30+');
    if (prefillQuote.startMonth) parts.push(prefillQuote.startMonth);
    return parts.join(' · ');
  }, [prefillQuote]);

  const handleChange = (e) => {
    setValidationError('');
    setStatus('');
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');
    setStatus('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setValidationError('Por favor completa tu nombre y correo electrónico.');
      return;
    }

    if (!formData.email.includes('@')) {
      setValidationError('Ingresa un correo electrónico válido.');
      return;
    }

    const combinedMessage = [
      prefillLabel ? `[Interés: ${prefillLabel}]` : '',
      formData.whatsapp.trim() ? `[WhatsApp: ${formData.whatsapp.trim()}]` : '',
      formData.message.trim() || 'Solicito asesoría y cotización personalizada.',
    ]
      .filter(Boolean)
      .join(' ');

    setLoading(true);

    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      );

      const { error } = await supabase.from('contacts').insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: combinedMessage,
        },
      ]);

      if (error) throw error;

      setStatus('success');
      setFormData({ name: '', email: '', whatsapp: '', message: '' });
      onClearPrefill?.();
    } catch (err) {
      console.error('Error al enviar formulario:', err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const whatsappDirectUrl = useMemo(() => {
    const context = prefillLabel
      ? ` Me interesa: ${prefillLabel}.`
      : '';
    const msg = `Hola, quiero recibir asesoría gratuita para estudiar idiomas en el extranjero.${context}`;
    return `https://wa.me/573118572469?text=${encodeURIComponent(msg)}`;
  }, [prefillLabel]);

  return (
    <section
      id="contactar"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-12 md:py-16"
    >
      <div className="mx-auto max-w-2xl px-4 md:px-6">
        <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)]">
          <div className="h-1.5 w-full bg-[var(--brand-blue)]" aria-hidden="true" />

          <div className="p-6 sm:p-8">
            <div className="text-center">
              <p className="text-[13px] font-bold uppercase tracking-wider text-[var(--brand-teal-ink)]">
                Asesoría gratuita
              </p>
              <h2
                id="contact-heading"
                className="mt-1.5 text-[24px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[30px]"
              >
                Recibe tu cotización personalizada
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                Déjanos tus datos y un asesor de International Travel Languages te contactará en menos de 24 horas.
              </p>
            </div>

            {/* Contexto prellenado desde Hero o Tarjeta de destino */}
            {prefillLabel && (
              <div className="mt-5 flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] pl-3.5 pr-1.5 py-1.5 text-[14px] text-[var(--status-info-ink)]">
                <div className="flex min-w-0 items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate font-semibold">
                    Cotizando: {prefillLabel}
                  </span>
                </div>
                {onClearPrefill && (
                  <button
                    type="button"
                    onClick={onClearPrefill}
                    aria-label="Quitar destino preseleccionado"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[var(--status-info-ink)] hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Nombre completo
                </label>
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej. Camila Rodríguez"
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                  >
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="contact-email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@correo.com"
                    className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                  >
                    WhatsApp (opcional)
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    id="contact-whatsapp"
                    inputMode="tel"
                    autoComplete="tel"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+57 300 000 0000"
                    className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Mensaje o pregunta
                </label>
                <textarea
                  name="message"
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos cuántas semanas te gustaría estudiar, si necesitas alojamiento o cualquier duda..."
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-3 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
              </div>

              {validationError && (
                <InlineFeedback variant="error" message={validationError} />
              )}

              {status === 'success' && (
                <InlineFeedback
                  variant="success"
                  title="¡Solicitud recibida!"
                  message="Gracias por escribirnos. Un asesor te contactará muy pronto con tu cotización."
                />
              )}

              {status === 'error' && (
                <InlineFeedback
                  variant="error"
                  title="No pudimos enviar el formulario"
                  message="Ocurrió un problema temporal. Intenta de nuevo o escríbenos directo por WhatsApp."
                />
              )}

              <ActionButton
                type="submit"
                variant="primary"
                loading={loading}
                fullWidth
              >
                {loading ? 'Enviando solicitud...' : 'Solicitar mi asesoría gratuita'}
              </ActionButton>
            </form>

            {/* Enlace híbrido directo a WhatsApp */}
            <div className="mt-5 border-t border-[var(--surface-subtle)] pt-4 text-center">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 text-[14px] font-semibold text-[var(--brand-teal-ink)] underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>¿Prefieres respuesta inmediata? Escríbenos por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
