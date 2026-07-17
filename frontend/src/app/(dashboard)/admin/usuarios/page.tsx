'use client';

import { Loader2, Users } from 'lucide-react';

export default function AdminUsuariosPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Gestionar Usuarios</h1><p className="text-gray-500 mt-1">Administra los usuarios de la plataforma</p></div>
      <div className="bg-white rounded-xl p-12 card-shadow text-center">
        <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Modulo en desarrollo</p>
      </div>
    </div>
  );
}
