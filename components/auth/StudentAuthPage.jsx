'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import ClassicAuthForm from '@/components/auth/ClassicAuthForm';
import { getSupabaseBrowserClient } from '@/lib/supabaseClient';

export default function StudentAuthPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let mounted = true;

    try {
      const supabase = getSupabaseBrowserClient();
      supabase.auth.getSession().then(({ data }) => {
        if (!mounted) return;
        if (data?.session) {
          router.replace('/portal');
          return;
        }
        setChecking(false);
      });
    } catch {
      if (mounted) setChecking(false);
    }

    return () => {
      mounted = false;
    };
  }, [router]);

  if (checking) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-4 text-[14px] font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-card)]">
          <Loader2 className="h-5 w-5 animate-spin text-[var(--brand-teal-ink)]" aria-hidden="true" />
          <span>Verificando sesión...</span>
        </div>
      </div>
    );
  }

  return (
    <ClassicAuthForm
      mode="student"
      defaultTab="register"
      onSuccess={() => {
        router.push('/portal');
      }}
    />
  );
}
