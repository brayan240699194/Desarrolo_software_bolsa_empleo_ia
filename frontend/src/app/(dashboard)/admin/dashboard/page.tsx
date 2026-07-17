'use client';

import { useState, useEffect } from 'react';
import { vacanteAPI } from '@/lib/api';
import { Loader2, Users, Building2, Briefcase, BarChart3 } from 'lucide-react';

export default function AdminDashboard() {
  const [vacantes, setVacantes] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => { vacanteAPI.listar().then(setVacantes).catch(() => {}).finally(() => setCargando(false)); }, []);

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  const stats = [
    { label: 'Total Usuarios', value: '--', icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Empresas', value: '--', icon: Building2, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Vacantes', value: vacantes.length.toString(), icon: Briefcase, color: 'bg-violet-50 text-violet-600' },
    { label: 'Tasa Empleabilidad', value: '--', icon: BarChart3, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Panel de Administracion</h1><p className="text-gray-500 mt-1">Vista general del sistema</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => { const Icon = s.icon; return (
          <div key={i} className="bg-white rounded-xl p-5 card-shadow">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}><Icon className="w-5 h-5" /></div>
              <div><p className="text-xs text-gray-500">{s.label}</p><p className="text-xl font-bold text-gray-900">{s.value}</p></div>
            </div>
          </div>
        ); })}
      </div>
      <div className="bg-white rounded-xl p-6 card-shadow">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Vacantes Recientes</h2>
        {vacantes.length === 0 ? <p className="text-gray-500 text-sm text-center py-8">No hay vacantes registradas</p> : (
          <div className="space-y-2">
            {vacantes.slice(0, 5).map((v: any) => (
              <div key={v.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div><p className="font-medium text-gray-900 text-sm">{v.titulo}</p><p className="text-xs text-gray-500">{v.ubicacion || 'N/A'}</p></div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${v.estado === 'activa' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{v.estado}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
