'use client';

import { useState, useEffect } from 'react';
import { authAPI } from '@/lib/api';
import { Loader2, Building2, Mail, Phone, Shield } from 'lucide-react';

export default function PerfilEmpresaPage() {
  const [perfil, setPerfil] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => { authAPI.obtenerPerfil().then(setPerfil).catch(() => {}).finally(() => setCargando(false)); }, []);

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="max-w-3xl space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Mi Empresa</h1><p className="text-gray-500 mt-1">Informacion de tu empresa en la plataforma</p></div>
      <div className="bg-white rounded-xl p-6 card-shadow">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-100">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center"><Building2 className="w-7 h-7" /></div>
          <div><h2 className="text-lg font-semibold text-gray-900">{perfil?.nombre || 'Empresa'}</h2><p className="text-sm text-gray-500">{perfil?.email}</p></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><Mail className="w-4 h-4 text-gray-400" /><div><p className="text-[10px] text-gray-400 uppercase">Email</p><p className="text-sm font-medium text-gray-900">{perfil?.email || 'N/A'}</p></div></div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><Phone className="w-4 h-4 text-gray-400" /><div><p className="text-[10px] text-gray-400 uppercase">Telefono</p><p className="text-sm font-medium text-gray-900">{perfil?.telefono || 'N/A'}</p></div></div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><Shield className="w-4 h-4 text-gray-400" /><div><p className="text-[10px] text-gray-400 uppercase">Rol</p><p className="text-sm font-medium text-gray-900 capitalize">{perfil?.rol || 'N/A'}</p></div></div>
        </div>
      </div>
    </div>
  );
}
