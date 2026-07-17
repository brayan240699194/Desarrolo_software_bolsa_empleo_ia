// ============================================
// LAYOUT: Dashboard del Estudiante
// Incluye sidebar y area de contenido
// ============================================

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { estaAutenticado, cargando, usuario } = useAuth();
  const router = useRouter();

  // Proteger la ruta: redirigir al login si no esta autenticado
  useEffect(() => {
    if (!cargando && !estaAutenticado) {
      router.push('/login');
    }
  }, [estaAutenticado, cargando, router]);

  // Mostrar cargando mientras se verifica la sesion
  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Cargando...</p>
        </div>
      </div>
    );
  }

  // No mostrar nada si no esta autenticado
  if (!estaAutenticado) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  );
}
