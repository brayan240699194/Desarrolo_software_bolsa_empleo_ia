'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { vacanteAPI } from '@/lib/api';
import { Vacante } from '@/types';
import toast from 'react-hot-toast';
import { PlusCircle, Loader2, MapPin, Clock, Eye, XCircle } from 'lucide-react';

export default function MisVacantesPage() {
  const router = useRouter();
  const [vacantes, setVacantes] = useState<Vacante[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => { cargarVacantes(); }, []);

  const cargarVacantes = async () => { try { const data = await vacanteAPI.misVacantes(); setVacantes(data); } catch {} finally { setCargando(false); } };

  const cerrarVacante = async (id: string) => {
    try { await fetch(`/api/vacantes/${id}/cerrar`, { method: 'PUT', headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }); toast.success('Vacante cerrada'); cargarVacantes(); } catch { toast.error('Error al cerrar vacante'); }
  };

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold text-gray-900">Mis Vacantes</h1><p className="text-gray-500 mt-1">Gestiona tus ofertas laborales</p></div>
        <button onClick={() => router.push('/empresa/nueva-vacante')} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"><PlusCircle className="w-4 h-4" /> Nueva Vacante</button>
      </div>

      {vacantes.length === 0 ? (
        <div className="bg-white rounded-xl p-12 card-shadow text-center"><PlusCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" /><p className="text-gray-500 text-sm mb-4">No tienes vacantes publicadas</p><button onClick={() => router.push('/empresa/nueva-vacante')} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">Publicar primera vacante</button></div>
      ) : (
        <div className="space-y-3">
          {vacantes.map((vac) => (
            <div key={vac.id} className="bg-white rounded-xl p-5 card-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{vac.titulo}</h3>
                  <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{vac.descripcion?.slice(0, 150)}...</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {vac.tipoContrato && <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"><Clock className="w-3 h-3" />{vac.tipoContrato.replace('_', ' ')}</span>}
                    {vac.modalidad && <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"><MapPin className="w-3 h-3" />{vac.modalidad}</span>}
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${vac.estado === 'activa' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{vac.estado}</span>
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0 ml-4">
                  <button onClick={() => router.push('/empresa/postulaciones')} className="p-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"><Eye className="w-4 h-4" /></button>
                  {vac.estado === 'activa' && <button onClick={() => cerrarVacante(vac.id)} className="p-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"><XCircle className="w-4 h-4" /></button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
