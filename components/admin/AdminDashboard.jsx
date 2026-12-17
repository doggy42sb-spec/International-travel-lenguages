'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Filter,
  Globe,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import InternationalTravelLogo from '@/components/InternationalTravelLogo';
import InlineFeedback from '@/components/portal/InlineFeedback';
import AdminLoginForm from '@/components/admin/AdminLoginForm';
import { getSupabaseBrowserClient } from '@/lib/supabaseClient';
import {
  formatContactDate,
  isWithinDays,
  parseContactRecord,
} from '@/lib/contactParser';

const SOURCE_OPTIONS = [
  { id: 'all', label: 'Todos los orígenes' },
  { id: 'formulario', label: 'Formulario web' },
  { id: 'portal', label: 'Portal estudiante' },
];

const DATE_OPTIONS = [
  { id: 'all', label: 'Todas las fechas' },
  { id: 'today', label: 'Hoy' },
  { id: '7d', label: 'Últimos 7 días' },
  { id: '30d', label: 'Últimos 30 días' },
];

export default function AdminDashboard() {
  const [authLoading, setAuthLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profile, setProfile] = useState(null); // { id, full_name, email, role }
  const [profileError, setProfileError] = useState(null); // { type: 'setup' | 'generic', message: string }

  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [fetchError, setFetchError] = useState(null); // { type: 'permission' | 'generic', message: string }
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  // Búsqueda y filtros
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [onlyWithWhatsapp, setOnlyWithWhatsapp] = useState(false);

  // Detalle seleccionado
  const [selectedContact, setSelectedContact] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  // Escucha sesión de Supabase Auth
  useEffect(() => {
    let mounted = true;
    let subscription = null;

    try {
      const supabase = getSupabaseBrowserClient();

      supabase.auth.getSession().then(({ data }) => {
        if (!mounted) return;
        setSession(data?.session || null);
        setAuthLoading(false);
      });

      const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (!mounted) return;
        setSession(nextSession || null);
        setAuthLoading(false);
      });
      subscription = listener?.subscription || null;
    } catch (err) {
      console.error('Error inicializando Supabase Auth:', err);
      if (mounted) {
        setAuthLoading(false);
      }
    }

    return () => {
      mounted = false;
      subscription?.unsubscribe?.();
    };
  }, []);

  // Carga los registros de la tabla `contacts`
  const fetchContacts = useCallback(async () => {
    setLoadingContacts(true);
    setFetchError(null);

    try {
      const supabase = getSupabaseBrowserClient();

      let result = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      // Si la tabla todavía no tiene `created_at`, ordena por `id` o sin orden
      if (result.error?.code === '42703') {
        result = await supabase
          .from('contacts')
          .select('*')
          .order('id', { ascending: false });

        if (result.error?.code === '42703') {
          result = await supabase.from('contacts').select('*');
        }
      }

      if (result.error) {
        if (result.error.code === '42501') {
          setFetchError({
            type: 'permission',
            message:
              'Tu usuario inició sesión correctamente, pero todavía falta aplicar el permiso de lectura para usuarios autenticados en Supabase (archivo supabase/admin-setup.sql).',
          });
        } else {
          setFetchError({
            type: 'generic',
            message: `No pudimos cargar los registros: ${result.error.message}`,
          });
        }
        return;
      }

      const parsed = (result.data || []).map(parseContactRecord);
      setContacts(parsed);
      setLastSyncedAt(new Date());
    } catch (err) {
      console.error('Error cargando contactos:', err);
      setFetchError({
        type: 'generic',
        message: 'Ocurrió un error inesperado al consultar los registros.',
      });
    } finally {
      setLoadingContacts(false);
    }
  }, []);

  // Verifica el rol del usuario en `public.profiles`
  const checkAdminProfile = useCallback(async (userId) => {
    setProfileLoading(true);
    setProfileError(null);
    setProfile(null);

    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email, role')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        if (error.code === '42P01' || error.code === 'PGRST205' || error.code === '42501') {
          setProfileError({
            type: 'setup',
            message:
              'Todavía falta ejecutar el archivo supabase/admin-setup.sql en Supabase SQL Editor para crear la tabla de roles y permisos.',
          });
        } else {
          setProfileError({
            type: 'generic',
            message: `No pudimos verificar los permisos de tu cuenta: ${error.message}`,
          });
        }
        return null;
      }

      if (!data) {
        setProfile({ id: userId, role: 'student' });
        return { id: userId, role: 'student' };
      }

      setProfile(data);
      return data;
    } catch (err) {
      console.error('Error verificando perfil admin:', err);
      setProfileError({
        type: 'generic',
        message: 'Ocurrió un error inesperado al verificar tu perfil.',
      });
      return null;
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!session?.user?.id) {
      setProfile(null);
      setProfileError(null);
      setContacts([]);
      setSelectedContact(null);
      setFetchError(null);
      return;
    }

    checkAdminProfile(session.user.id).then((loadedProfile) => {
      if (loadedProfile?.role === 'admin') {
        fetchContacts();
      } else {
        setContacts([]);
        setSelectedContact(null);
      }
    });
  }, [session, checkAdminProfile, fetchContacts]);

  // Cierra el modal de detalle con tecla Escape
  useEffect(() => {
    if (!selectedContact) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedContact(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedContact]);

  const handleSignOut = async () => {
    try {
      const supabase = getSupabaseBrowserClient();
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Error cerrando sesión:', err);
    }
  };

  const handleCopy = async (value, fieldKey) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Fallback silencioso si el navegador bloquea clipboard
    }
  };

  // Métricas rápidas
  const stats = useMemo(() => {
    const total = contacts.length;
    const last7Days = contacts.filter((c) => isWithinDays(c.createdAt, 7)).length;
    const withWhatsapp = contacts.filter((c) => Boolean(c.whatsapp)).length;
    return { total, last7Days, withWhatsapp };
  }, [contacts]);

  // Aplicación de búsqueda y filtros
  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return contacts.filter((c) => {
      if (sourceFilter !== 'all' && c.source !== sourceFilter) return false;
      if (onlyWithWhatsapp && !c.whatsapp) return false;

      if (dateFilter === 'today' && !isWithinDays(c.createdAt, 0)) return false;
      if (dateFilter === '7d' && !isWithinDays(c.createdAt, 7)) return false;
      if (dateFilter === '30d' && !isWithinDays(c.createdAt, 30)) return false;

      if (q) {
        const haystack = [
          c.name,
          c.email,
          c.whatsapp,
          c.interest,
          c.startMonth,
          c.cleanMessage,
          c.rawMessage,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [contacts, searchQuery, sourceFilter, dateFilter, onlyWithWhatsapp]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    sourceFilter !== 'all' ||
    dateFilter !== 'all' ||
    onlyWithWhatsapp;

  const clearFilters = () => {
    setSearchQuery('');
    setSourceFilter('all');
    setDateFilter('all');
    setOnlyWithWhatsapp(false);
  };

  // Estado inicial verificando sesión
  if (authLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-4 text-[14px] font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-card)]">
          <Loader2 className="h-5 w-5 animate-spin text-[var(--brand-teal-ink)]" aria-hidden="true" />
          <span>Verificando sesión...</span>
        </div>
      </div>
    );
  }

  // Pantalla de login / registro admin si no hay sesión activa
  if (!session) {
    return <AdminLoginForm onSuccess={(nextSession) => setSession(nextSession)} />;
  }

  // Verificando rol del usuario autenticado
  if (profileLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-4 text-[14px] font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-card)]">
          <Loader2 className="h-5 w-5 animate-spin text-[var(--brand-teal-ink)]" aria-hidden="true" />
          <span>Verificando permisos de administrador...</span>
        </div>
      </div>
    );
  }

  // Error de configuración SQL o permisos de perfiles
  if (profileError) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)]">
          <InlineFeedback
            variant={profileError.type === 'setup' ? 'warning' : 'error'}
            title={
              profileError.type === 'setup'
                ? 'Falta configurar roles en Supabase'
                : 'No pudimos verificar tu acceso'
            }
            message={profileError.message}
          />
          <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => checkAdminProfile(session.user.id).then((p) => p?.role === 'admin' && fetchContacts())}
              className="inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] bg-[var(--action-primary)] px-4 text-[14px] font-bold text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)]"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--brand-blue)] px-4 text-[14px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--brand-blue)]/5"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Usuario autenticado pero con rol estudiante (sin acceso a /admin)
  if (profile && profile.role !== 'admin') {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)]">
          <div className="h-1.5 w-full bg-[var(--brand-blue)]" aria-hidden="true" />
          <div className="p-6 text-center sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] text-[var(--status-warning-ink)]">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-[20px] font-extrabold text-[var(--ink-primary)]">
              Acceso solo para administradores
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">
              Iniciaste sesión como <strong className="text-[var(--ink-primary)]">{session.user?.email}</strong>, pero esta cuenta tiene rol de estudiante.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/portal"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-md)] bg-[var(--action-primary)] px-4 text-[15px] font-bold text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)]"
              >
                Ir a mi portal de estudiante
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--brand-blue)] px-4 text-[14px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--brand-blue)]/5"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Cerrar sesión para entrar como admin</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh pb-12">
      {/* Barra superior */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Ir al sitio público"
              className="inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <InternationalTravelLogo className="w-[148px] sm:w-[172px]" priority />
            </Link>
            <span className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)] sm:inline-flex">
              Admin · Registros
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden max-w-[220px] truncate text-[13px] font-medium text-[var(--ink-muted)] lg:inline">
              {profile?.full_name || session.user?.email}
            </span>

            <button
              type="button"
              onClick={fetchContacts}
              disabled={loadingContacts}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-subtle)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <RefreshCw
                className={`h-4 w-4 ${loadingContacts ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Actualizar</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--brand-blue)] px-3 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--brand-blue)]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-6 md:px-6 md:pt-8">
        {/* Encabezado de página */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[24px] font-extrabold leading-tight text-[var(--ink-primary)] sm:text-[28px]">
              Personas registradas
            </h1>
            <p className="mt-1 text-[14px] text-[var(--ink-muted)]">
              Solicitudes recibidas desde el formulario de cotización y el portal de estudiantes.
            </p>
          </div>

          {lastSyncedAt && (
            <p className="text-[12px] font-medium text-[var(--ink-muted)] tabular-nums">
              Actualizado:{' '}
              {new Intl.DateTimeFormat('es-CO', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              }).format(lastSyncedAt)}
            </p>
          )}
        </div>

        {/* Resumen rápido (3 tarjetas) */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Total registros
              </span>
              <Users className="h-4 w-4 text-[var(--brand-teal-ink)]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-[28px] font-extrabold leading-none text-[var(--ink-primary)] tabular-nums">
              {stats.total}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Últimos 7 días
              </span>
              <Calendar className="h-4 w-4 text-[var(--brand-teal-ink)]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-[28px] font-extrabold leading-none text-[var(--ink-primary)] tabular-nums">
              {stats.last7Days}
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Con WhatsApp
              </span>
              <MessageCircle className="h-4 w-4 text-[var(--brand-teal-ink)]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-[28px] font-extrabold leading-none text-[var(--ink-primary)] tabular-nums">
              {stats.withWhatsapp}
            </p>
          </div>
        </div>

        {/* Error de consulta o permisos */}
        {fetchError && (
          <div className="mt-5">
            <InlineFeedback
              variant={fetchError.type === 'permission' ? 'warning' : 'error'}
              title={
                fetchError.type === 'permission'
                  ? 'Falta activar permisos de lectura en Supabase'
                  : 'Error cargando registros'
              }
              message={fetchError.message}
              actionLabel="Reintentar"
              onAction={fetchContacts}
            />
          </div>
        )}

        {/* Barra de búsqueda y filtros */}
        <section
          aria-label="Búsqueda y filtros"
          className="mt-5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-card)]"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nombre, correo, WhatsApp, destino o mensaje..."
                aria-label="Buscar registros"
                className="min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] pl-10 pr-9 text-[14px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                <select
                  aria-label="Filtrar por origen"
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3 text-[13px] font-semibold text-[var(--ink-primary)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                >
                  {SOURCE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <select
                aria-label="Filtrar por fecha"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="min-h-[44px] rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3 text-[13px] font-semibold text-[var(--ink-primary)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
              >
                {DATE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setOnlyWithWhatsapp((prev) => !prev)}
                aria-pressed={onlyWithWhatsapp}
                className={[
                  'inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                  onlyWithWhatsapp
                    ? 'border-[var(--brand-teal-ink)] bg-[var(--action-primary)]/20 text-[var(--ink-primary)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]',
                ].join(' ')}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Con WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--surface-subtle)] pt-3 text-[13px] text-[var(--ink-muted)]">
            <span className="tabular-nums">
              Mostrando <strong className="text-[var(--ink-primary)]">{filteredContacts.length}</strong> de{' '}
              <strong className="text-[var(--ink-primary)]">{contacts.length}</strong> registros
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-[var(--brand-teal-ink)] underline underline-offset-4 hover:opacity-80"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </section>

        {/* Lista de registros */}
        <section aria-label="Listado de registros" className="mt-5">
          {loadingContacts && contacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-6 py-14 text-center">
              <Loader2 className="h-7 w-7 animate-spin text-[var(--brand-teal-ink)]" aria-hidden="true" />
              <p className="mt-3 text-[14px] font-semibold text-[var(--ink-primary)]">
                Cargando registros...
              </p>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-6 py-14 text-center">
              <Inbox className="h-9 w-9 text-[var(--ink-muted)]" aria-hidden="true" />
              <p className="mt-3 text-[16px] font-bold text-[var(--ink-primary)]">
                {contacts.length === 0
                  ? 'Todavía no hay registros para mostrar'
                  : 'Ningún registro coincide con tu búsqueda'}
              </p>
              <p className="mt-1 max-w-md text-[14px] text-[var(--ink-muted)]">
                {contacts.length === 0
                  ? 'Cuando una persona llene el formulario de cotización o el portal, aparecerá aquí automáticamente.'
                  : 'Prueba cambiando las palabras clave o limpiando los filtros activos.'}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-[var(--action-primary)] px-4 text-[14px] font-bold text-[var(--action-on-primary)] hover:bg-[var(--action-primary-hover)]"
                >
                  Ver todos los registros
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Tabla para escritorio */}
              <div className="hidden overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)] md:block">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)]/70 text-[12px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                        <th className="px-4 py-3">Persona</th>
                        <th className="px-4 py-3">WhatsApp</th>
                        <th className="px-4 py-3">Interés / Origen</th>
                        <th className="px-4 py-3">Mensaje</th>
                        <th className="px-4 py-3 text-right">Fecha</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--surface-subtle)] text-[14px]">
                      {filteredContacts.map((lead) => (
                        <tr
                          key={lead.id}
                          onClick={() => setSelectedContact(lead)}
                          className="cursor-pointer transition-colors hover:bg-[var(--surface-canvas)]/70"
                        >
                          <td className="px-4 py-3.5 align-top">
                            <p className="font-bold text-[var(--ink-primary)]">{lead.name}</p>
                            {lead.email && (
                              <a
                                href={`mailto:${lead.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="mt-0.5 inline-flex items-center gap-1 text-[13px] text-[var(--ink-muted)] hover:text-[var(--brand-teal-ink)] hover:underline"
                              >
                                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span className="max-w-[220px] truncate">{lead.email}</span>
                              </a>
                            )}
                          </td>

                          <td className="px-4 py-3.5 align-top whitespace-nowrap">
                            {lead.whatsapp ? (
                              lead.whatsappHref ? (
                                <a
                                  href={lead.whatsappHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-2.5 py-1 text-[12px] font-semibold text-[var(--status-success-ink)] hover:opacity-85"
                                >
                                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{lead.whatsapp}</span>
                                </a>
                              ) : (
                                <span className="text-[13px] font-medium text-[var(--ink-body)]">
                                  {lead.whatsapp}
                                </span>
                              )
                            ) : (
                              <span className="text-[12px] text-[var(--ink-muted)]">—</span>
                            )}
                          </td>

                          <td className="px-4 py-3.5 align-top">
                            <div className="flex flex-col items-start gap-1.5">
                              <span
                                className={[
                                  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide',
                                  lead.source === 'portal'
                                    ? 'border border-[var(--status-info-border)] bg-[var(--status-info-bg)] text-[var(--status-info-ink)]'
                                    : 'border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]',
                                ].join(' ')}
                              >
                                <Globe className="h-3 w-3" aria-hidden="true" />
                                {lead.source === 'portal' ? 'Portal' : 'Formulario'}
                              </span>
                              {lead.interest && (
                                <span className="inline-flex items-start gap-1 text-[13px] font-semibold text-[var(--ink-primary)]">
                                  <MapPin
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-teal-ink)]"
                                    aria-hidden="true"
                                  />
                                  <span className="line-clamp-2 max-w-[240px]">{lead.interest}</span>
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="max-w-[300px] px-4 py-3.5 align-top">
                            <p className="line-clamp-2 text-[13px] leading-relaxed text-[var(--ink-body)]">
                              {lead.cleanMessage}
                            </p>
                          </td>

                          <td className="px-4 py-3.5 text-right align-top whitespace-nowrap text-[12px] font-medium text-[var(--ink-muted)] tabular-nums">
                            {formatContactDate(lead.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Tarjetas para móvil */}
              <div className="space-y-3 md:hidden">
                {filteredContacts.map((lead) => (
                  <article
                    key={lead.id}
                    onClick={() => setSelectedContact(lead)}
                    className="cursor-pointer rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-card)] active:bg-[var(--surface-subtle)]/40"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate text-[16px] font-bold text-[var(--ink-primary)]">
                          {lead.name}
                        </h2>
                        {lead.email && (
                          <p className="truncate text-[13px] text-[var(--ink-muted)]">{lead.email}</p>
                        )}
                      </div>
                      <span
                        className={[
                          'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide',
                          lead.source === 'portal'
                            ? 'border border-[var(--status-info-border)] bg-[var(--status-info-bg)] text-[var(--status-info-ink)]'
                            : 'border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]',
                        ].join(' ')}
                      >
                        {lead.source === 'portal' ? 'Portal' : 'Formulario'}
                      </span>
                    </div>

                    {lead.interest && (
                      <div className="mt-2.5 flex items-start gap-1.5 rounded-[var(--radius-sm)] bg-[var(--surface-canvas)] px-2.5 py-1.5 text-[13px] font-semibold text-[var(--ink-primary)]">
                        <MapPin
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-teal-ink)]"
                          aria-hidden="true"
                        />
                        <span>{lead.interest}</span>
                      </div>
                    )}

                    <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-[var(--ink-body)]">
                      {lead.cleanMessage}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--surface-subtle)] pt-2.5 text-[12px] text-[var(--ink-muted)]">
                      {lead.whatsapp ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--status-success-ink)]">
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {lead.whatsapp}
                        </span>
                      ) : (
                        <span>Sin WhatsApp</span>
                      )}
                      <span className="tabular-nums">{formatContactDate(lead.createdAt)}</span>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </main>

      {/* Modal de detalle del registro */}
      {selectedContact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-detail-title"
          onClick={() => setSelectedContact(null)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--surface-overlay)] p-0 sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-full overflow-y-auto rounded-t-[var(--radius-sheet)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-sheet)] sm:max-w-lg sm:rounded-[var(--radius-lg)]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--surface-subtle)] px-5 py-4">
              <div className="min-w-0">
                <span
                  className={[
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide',
                    selectedContact.source === 'portal'
                      ? 'border border-[var(--status-info-border)] bg-[var(--status-info-bg)] text-[var(--status-info-ink)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]',
                  ].join(' ')}
                >
                  {selectedContact.source === 'portal' ? 'Portal estudiante' : 'Formulario web'}
                </span>
                <h2
                  id="lead-detail-title"
                  className="mt-1.5 text-[20px] font-extrabold text-[var(--ink-primary)]"
                >
                  {selectedContact.name}
                </h2>
                <p className="mt-0.5 text-[12px] text-[var(--ink-muted)] tabular-nums">
                  Registrado: {formatContactDate(selectedContact.createdAt)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedContact(null)}
                aria-label="Cerrar detalle"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-[14px]">
              {/* Datos de contacto */}
              <div className="space-y-2.5">
                {selectedContact.email && (
                  <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                        Correo electrónico
                      </p>
                      <a
                        href={`mailto:${selectedContact.email}`}
                        className="block truncate font-semibold text-[var(--ink-primary)] hover:underline"
                      >
                        {selectedContact.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(selectedContact.email, 'email')}
                      aria-label="Copiar correo"
                      className="inline-flex h-9 shrink-0 items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 text-[12px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--status-success-ink)]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {selectedContact.whatsapp && (
                  <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--status-success-ink)]">
                        WhatsApp
                      </p>
                      <p className="truncate font-semibold text-[var(--ink-primary)]">
                        {selectedContact.whatsapp}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(selectedContact.whatsapp, 'whatsapp')}
                        aria-label="Copiar WhatsApp"
                        className="inline-flex h-9 items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 text-[12px] font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                      >
                        {copiedField === 'whatsapp' ? (
                          <Check className="h-3.5 w-3.5 text-[var(--status-success-ink)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      {selectedContact.whatsappHref && (
                        <a
                          href={selectedContact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1 rounded-[var(--radius-sm)] bg-[var(--brand-blue)] px-3 text-[12px] font-bold text-white hover:opacity-90"
                        >
                          <span>Abrir</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Interés extraído */}
              {selectedContact.interest && (
                <div className="rounded-[var(--radius-sm)] border border-[var(--status-info-border)] bg-[var(--status-info-bg)] px-3.5 py-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--status-info-ink)]">
                    Interés / Destino seleccionado
                  </p>
                  <p className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                    {selectedContact.interest}
                  </p>
                  {selectedContact.startMonth && (
                    <p className="mt-1 text-[12px] text-[var(--status-info-ink)]">
                      Inicio estimado: {selectedContact.startMonth}
                    </p>
                  )}
                </div>
              )}

              {/* Mensaje completo */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Mensaje
                </p>
                <div className="mt-1.5 whitespace-pre-wrap rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-3.5 leading-relaxed text-[var(--ink-body)]">
                  {selectedContact.cleanMessage}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
