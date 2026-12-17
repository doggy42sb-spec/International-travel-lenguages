'use client';

import React from 'react';
import ClassicAuthForm from '@/components/auth/ClassicAuthForm';

export default function AdminLoginForm({ onSuccess }) {
  return <ClassicAuthForm mode="admin" defaultTab="login" onSuccess={onSuccess} />;
}
