'use client';

import { Building2 } from 'lucide-react';

export default function AdminEmpresasPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Empresas Registradas</h1><p className="text-gray-500 mt-1">Listado de empresas en la plataforma</p></div>
      <div className="bg-white rounded-xl p-12 card-shadow text-center">
        <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Modulo en desarrollo</p>
      </div>
    </div>
  );
}
