/**
 * Extrae metadatos estructurados del campo `message` guardado por
 * ContactFormSupabase y PortalWorkspace sin alterar el texto original.
 */
export function parseContactRecord(raw) {
  const originalMessage = typeof raw?.message === 'string' ? raw.message.trim() : '';

  let source = 'formulario';
  let interest = '';
  let startMonth = '';
  let whatsapp = '';
  let cleanMessage = originalMessage;

  // Caso 1: Registro originado desde /portal
  if (cleanMessage.startsWith('[Portal Preselección]')) {
    source = 'portal';
    const body = cleanMessage.replace(/^\[Portal Preselección\]\s*/i, '');
    const destMatch = body.match(/Destinos:\s*([^|]+)/i);
    const startMatch = body.match(/Inicio estimado:\s*(.+)$/i);

    if (destMatch) {
      interest = destMatch[1].trim();
    }
    if (startMatch) {
      startMonth = startMatch[1].trim();
    }

    cleanMessage = interest
      ? `Preselección desde portal${startMonth ? ` · Inicio estimado: ${startMonth}` : ''}`
      : body;
  } else {
    // Caso 2: Registro originado desde ContactFormSupabase
    const interestMatch = cleanMessage.match(/\[Interés:\s*([^\]]+)\]/i);
    if (interestMatch) {
      interest = interestMatch[1].trim();
      cleanMessage = cleanMessage.replace(interestMatch[0], '').trim();
    }

    const whatsappMatch = cleanMessage.match(/\[WhatsApp:\s*([^\]]+)\]/i);
    if (whatsappMatch) {
      whatsapp = whatsappMatch[1].trim();
      cleanMessage = cleanMessage.replace(whatsappMatch[0], '').trim();
    }
  }

  // Normaliza teléfono para enlace directo de WhatsApp si existe
  const rawDigits = whatsapp.replace(/\D/g, '');
  let whatsappHref = '';
  if (rawDigits.length >= 7) {
    const normalized = rawDigits.length === 10 ? `57${rawDigits}` : rawDigits;
    const greeting = `Hola ${raw?.name?.trim() || ''}, te escribimos de International Travel Languages sobre tu solicitud de información.`;
    whatsappHref = `https://wa.me/${normalized}?text=${encodeURIComponent(greeting.trim())}`;
  }

  const createdAt = raw?.created_at || raw?.createdAt || null;
  const createdDate = createdAt ? new Date(createdAt) : null;
  const validDate =
    createdDate && !Number.isNaN(createdDate.getTime()) ? createdDate : null;

  return {
    id: raw?.id ?? `${raw?.email || 'lead'}-${createdAt || Math.random()}`,
    name: raw?.name?.trim() || 'Sin nombre',
    email: raw?.email?.trim() || '',
    source,
    interest,
    startMonth,
    whatsapp,
    whatsappHref,
    cleanMessage: cleanMessage || originalMessage || 'Sin mensaje adicional',
    rawMessage: originalMessage,
    createdAt: validDate,
  };
}

export function formatContactDate(date) {
  if (!date) return 'Sin fecha';
  return new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function isWithinDays(date, days) {
  if (!date) return false;
  const now = new Date();
  if (days === 0) {
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate()
    );
  }
  const diffMs = now.getTime() - date.getTime();
  return diffMs >= 0 && diffMs <= days * 24 * 60 * 60 * 1000;
}
