'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, UserPlus } from 'lucide-react';
import InternationalTravelLogo from '@/components/InternationalTravelLogo';
import ActionButton from '@/components/portal/ActionButton';
import InlineFeedback from '@/components/portal/InlineFeedback';
import { getSupabaseBrowserClient } from '@/lib/supabaseClient';

function mapAuthError(message = '') {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.';
  }
  if (lower.includes('user already registered')) {
    return 'Ya existe una cuenta registrada con ese correo. Prueba en la pestaña "Iniciar sesión".';
  }
  if (lower.includes('email not confirmed')) {
    return 'Tu cuenta aún no ha sido confirmada. Revisa tu correo (o desactiva "Confirm email" en Supabase Auth).';
  }
  if (lower.includes('password should be at least')) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  if (lower.includes('invalid email') || lower.includes('unable to validate email')) {
    return 'Ingresa un correo electrónico válido.';
  }
  if (lower.includes('signups not allowed')) {
    return 'El registro de cuentas está desactivado en Supabase. Activa "Allow new users to sign up" en Authentication → Providers → Email.';
  }
  if (lower.includes('too many requests') || lower.includes('rate limit')) {
    return 'Demasiados intentos seguidos. Espera un momento antes de volver a intentar.';
  }
  return `No pudimos completar la solicitud: ${message || 'verifica tu conexión e intenta de nuevo.'}`;
}

export default function ClassicAuthForm({
  mode = 'student', // 'student' | 'admin'
  defaultTab = 'login', // 'login' | 'register'
  onSuccess,
}) {
  const isAdminMode = mode === 'admin';

  const [tab, setTab] = useState(defaultTab);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMsg('Ingresa tu correo electrónico y contraseña.');
      return;
    }

    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        setErrorMsg(mapAuthError(error.message));
        return;
      }

      if (data?.session) {
        onSuccess?.(data.session);
      }
    } catch (err) {
      console.error('Error iniciando sesión:', err);
      setErrorMsg('Ocurrió un error al conectar con el servidor de autenticación.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanAdminCode = adminCode.trim();

    if (!cleanName) {
      setErrorMsg('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Ingresa un correo electrónico válido.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Las contraseñas no coinciden.');
      return;
    }
    if (isAdminMode && !cleanAdminCode) {
      setErrorMsg('Ingresa el código secreto de administrador para crear esta cuenta.');
      return;
    }

    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();

      // En modo admin, valida primero el código secreto en Postgres antes de crear la cuenta
      if (isAdminMode) {
        const { data: isCodeValid, error: rpcError } = await supabase.rpc(
          'verify_admin_invite_code',
          { code: cleanAdminCode }
        );

        if (rpcError) {
          console.error('Error validando código admin:', rpcError);
          setErrorMsg(
            'Aún no está configurado el validador de código en Supabase. Ejecuta el archivo supabase/admin-setup.sql en SQL Editor.'
          );
          return;
        }

        if (!isCodeValid) {
          setErrorMsg('El código secreto de administrador es incorrecto.');
          return;
        }
      }

      const metadata = isAdminMode
        ? { full_name: cleanName, admin_code: cleanAdminCode }
        : { full_name: cleanName };

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: metadata,
        },
      });

      if (error) {
        setErrorMsg(mapAuthError(error.message));
        return;
      }

      // Supabase devuelve user con identities vacío si el correo ya existía y la confirmación está activa
      if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setErrorMsg(
          'Ya existe una cuenta registrada con ese correo. Prueba en la pestaña "Iniciar sesión".'
        );
        return;
      }

      if (data?.session) {
        onSuccess?.(data.session);
        return;
      }

      // Cuenta creada pero requiere confirmación de correo según configuración de Supabase
      setPassword('');
      setConfirmPassword('');
      setAdminCode('');
      setTab('login');
      setSuccessMsg(
        '¡Cuenta creada correctamente! Revisa tu correo para confirmarla y luego inicia sesión aquí.'
      );
    } catch (err) {
      console.error('Error registrando cuenta:', err);
      setErrorMsg('Ocurrió un error inesperado al crear la cuenta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-card)]">
        <div className="h-1.5 w-full bg-[var(--brand-blue)]" aria-hidden="true" />

        <div className="p-6 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <InternationalTravelLogo className="w-[180px]" priority />

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              {isAdminMode ? (
                <>
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Acceso administrativo</span>
                </>
              ) : (
                <>
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Portal de estudiantes</span>
                </>
              )}
            </span>

            <h1 className="mt-3 text-[22px] font-extrabold leading-tight text-[var(--ink-primary)]">
              {tab === 'login'
                ? isAdminMode
                  ? 'Panel de registros'
                  : 'Inicia sesión en tu portal'
                : isAdminMode
                  ? 'Crear cuenta de administrador'
                  : 'Crea tu cuenta de estudiante'}
            </h1>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
              {tab === 'login'
                ? isAdminMode
                  ? 'Ingresa con tu cuenta de administrador para gestionar las personas registradas.'
                  : 'Accede a tu preselección de destinos, guías oficiales y seguimiento.'
                : isAdminMode
                  ? 'Regístrate con el código secreto del equipo para habilitar tu acceso al dashboard.'
                  : 'Regístrate gratis para guardar tu plan de viaje y recibir asesoría personalizada.'}
            </p>
          </div>

          {/* Selector clásico de pestañas: Iniciar sesión / Crear cuenta */}
          <div
            role="tablist"
            aria-label="Opciones de acceso"
            className="mt-6 grid grid-cols-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              onClick={() => switchTab('login')}
              className={[
                'min-h-[42px] rounded-[var(--radius-sm)] text-[14px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                tab === 'login'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]',
              ].join(' ')}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              onClick={() => switchTab('register')}
              className={[
                'min-h-[42px] rounded-[var(--radius-sm)] text-[14px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]',
                tab === 'register'
                  ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]',
              ].join(' ')}
            >
              {isAdminMode ? 'Crear cuenta admin' : 'Crear cuenta'}
            </button>
          </div>

          {successMsg && (
            <div className="mt-4">
              <InlineFeedback variant="success" message={successMsg} />
            </div>
          )}

          <form
            onSubmit={tab === 'login' ? handleLogin : handleRegister}
            noValidate
            className="mt-5 space-y-4"
          >
            {tab === 'register' && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Nombre completo
                </label>
                <input
                  id="auth-fullname"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setErrorMsg('');
                    setFullName(e.target.value);
                  }}
                  placeholder="Ej. Laura Gómez"
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
              >
                Correo electrónico
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete={tab === 'login' ? 'username' : 'email'}
                inputMode="email"
                required
                value={email}
                onChange={(e) => {
                  setErrorMsg('');
                  setEmail(e.target.value);
                }}
                placeholder="tu@correo.com"
                className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
              >
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setErrorMsg('');
                    setPassword(e.target.value);
                  }}
                  placeholder={tab === 'register' ? 'Mínimo 6 caracteres' : '••••••••'}
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] pl-3.5 pr-12 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute right-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[var(--radius-sm)] text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-focus)]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {tab === 'register' && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="mb-1.5 block text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  Confirmar contraseña
                </label>
                <input
                  id="auth-confirm-password"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setErrorMsg('');
                    setConfirmPassword(e.target.value);
                  }}
                  placeholder="Repite tu contraseña"
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
              </div>
            )}

            {tab === 'register' && isAdminMode && (
              <div>
                <label
                  htmlFor="auth-admin-code"
                  className="mb-1.5 flex items-center gap-1.5 text-[14px] font-semibold text-[var(--ink-primary)]"
                >
                  <KeyRound className="h-4 w-4 text-[var(--brand-teal-ink)]" aria-hidden="true" />
                  <span>Código secreto de administrador</span>
                </label>
                <input
                  id="auth-admin-code"
                  name="adminCode"
                  type="password"
                  autoComplete="off"
                  required
                  value={adminCode}
                  onChange={(e) => {
                    setErrorMsg('');
                    setAdminCode(e.target.value);
                  }}
                  placeholder="Ej. ITL-ADMIN-2026"
                  className="min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 text-[16px] text-[var(--ink-body)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--border-focus)] focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                />
                <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
                  Solo quienes tengan este código obtienen rol administrador en el panel.
                </p>
              </div>
            )}

            {errorMsg && <InlineFeedback variant="error" message={errorMsg} />}

            <ActionButton type="submit" variant="primary" loading={loading} fullWidth>
              {loading
                ? tab === 'login'
                  ? 'Ingresando...'
                  : 'Creando cuenta...'
                : tab === 'login'
                  ? isAdminMode
                    ? 'Ingresar al panel'
                    : 'Iniciar sesión'
                  : isAdminMode
                    ? 'Crear cuenta de administrador'
                    : 'Crear mi cuenta'}
            </ActionButton>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[var(--surface-subtle)] pt-4 text-center">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[14px] font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver al sitio principal</span>
            </Link>

            {!isAdminMode && (
              <Link
                href="/portal"
                className="inline-flex min-h-[44px] items-center justify-center text-[14px] font-semibold text-[var(--brand-teal-ink)] underline underline-offset-4 hover:opacity-80"
              >
                Explorar /portal sin cuenta
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
