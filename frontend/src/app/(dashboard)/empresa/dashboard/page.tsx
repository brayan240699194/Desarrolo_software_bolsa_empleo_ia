'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { vacanteAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { LayoutDashboard, Briefcase, PlusCircle, Users, Loader2, ArrowRight } from 'lucide-react';

export default function EmpresaDashboard() {
  const router = useRouter();
  const [vacantes, setVacantes] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    try { const vacs = await vacanteAPI.misVacantes(); setVacantes(vacs); } catch {} finally { setCargando(false); }
  };

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  const activas = vacantes.filter((v) => v.estado === 'activa').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold text-gray-900">Dashboard Empresa</h1><p className="text-gray-500 mt-1">Gestiona tus vacantes y candidatos</p></div>
        <button onClick={() => router.push('/empresa/nueva-vacante')} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"><PlusCircle className="w-4 h-4" /> Nueva Vacante</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 card-shadow"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><Briefcase className="w-5 h-5" /></div><div><p className="text-xs text-gray-500">Vacantes Activas</p><p className="text-xl font-bold text-gray-900">{activas}</p></div></div></div>
        <div className="bg-white rounded-xl p-5 card-shadow"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-gray-50 text-gray-600 flex items-center justify-center"><LayoutDashboard className="w-5 h-5" /></div><div><p className="text-xs text-gray-500">Total Vacantes</p><p className="text-xl font-bold text-gray-900">{vacantes.length}</p></div></div></div>
        <div className="bg-white rounded-xl p-5 card-shadow"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><Users className="w-5 h-5" /></div><div><p className="text-xs text-gray-500">Total Candidatos</p><p className="text-xl font-bold text-gray-900">--</p></div></div></div>
      </div>

      <div className="bg-white rounded-xl p-6 card-shadow">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Mis Vacantes</h2>
        {vacantes.length === 0 ? (
          <div className="text-center py-10"><Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" /><p className="text-gray-500 text-sm mb-4">No tienes vacantes publicadas</p><button onClick={() => router.push('/empresa/nueva-vacante')} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"><PlusCircle className="w-4 h-4" /> Publicar primera vacante</button></div>
        ) : (
          <div className="space-y-2">
            {vacantes.map((vac) => (
              <div key={vac.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="min-w-0 flex-1"><h3 className="font-medium text-gray-900 text-sm truncate">{vac.titulo}</h3><p className="text-xs text-gray-500">{vac.tipoContrato?.replace('_', ' ')} · {vac.modalidad}</p></div>
                <div className="flex items-center gap-2 shrink-0 ml-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${vac.estado === 'activa' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{vac.estado}</span>
                  <button onClick={() => router.push('/empresa/postulaciones')} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-0.5">Ver <ArrowRight className="w-3 h-3" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
