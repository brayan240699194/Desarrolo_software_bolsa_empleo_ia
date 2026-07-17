'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { iaAPI, vacanteAPI, postulacionAPI } from '@/lib/api';
import { RecomendacionEmpleo, Vacante } from '@/types';
import toast from 'react-hot-toast';
import { Search, MapPin, Clock, Filter, Loader2, Target, Sparkles } from 'lucide-react';

export default function EmpleosRecomendadosPage() {
  const router = useRouter();
  const [recomendaciones, setRecomendaciones] = useState<RecomendacionEmpleo[]>([]);
  const [vacantes, setVacantes] = useState<Vacante[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroModalidad, setFiltroModalidad] = useState('');
  const [filtroContrato, setFiltroContrato] = useState('');

  useEffect(() => { cargarRecomendaciones(); }, []);

  const cargarRecomendaciones = async () => {
    try {
      const recs = await iaAPI.recomendaciones();
      setRecomendaciones(recs);
    } catch {
      try { const vacs = await vacanteAPI.listar({ estado: 'activa' }); setVacantes(vacs); } catch {}
    } finally { setCargando(false); }
  };

  const handleBusqueda = async () => {
    if (!busqueda.trim()) return;
    setCargando(true);
    try { const resultados = await vacanteAPI.buscar(busqueda); setVacantes(resultados); setRecomendaciones([]); } catch {} finally { setCargando(false); }
  };

  const handlePostularse = async (vacanteId: string) => {
    try { await postulacionAPI.postularse(vacanteId); toast.success('Te has postulado exitosamente'); } catch (error: any) { toast.error(error.response?.data?.error || 'Error al postularse'); }
  };

  if (cargando) return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Empleos Recomendados</h1>
        <p className="text-gray-500 mt-1">Ofertas laborales seleccionadas por IA segun tu perfil</p>
      </div>

      <div className="bg-white rounded-xl p-4 card-shadow">
        <div className="flex gap-3 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleBusqueda()} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Buscar por titulo, empresa o ubicacion..." />
          </div>
          <button onClick={handleBusqueda} className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">Buscar</button>
        </div>
        <div className="flex gap-2">
          <select value={filtroModalidad} onChange={(e) => setFiltroModalidad(e.target.value)} className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600 bg-gray-50">
            <option value="">Todas las modalidades</option><option value="remoto">Remoto</option><option value="presencial">Presencial</option><option value="hibrido">Hibrido</option>
          </select>
          <select value={filtroContrato} onChange={(e) => setFiltroContrato(e.target.value)} className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600 bg-gray-50">
            <option value="">Todos los contratos</option><option value="tiempo_completo">Tiempo completo</option><option value="medio_tiempo">Medio tiempo</option><option value="pasantia">Pasantia</option>
          </select>
        </div>
      </div>

      {recomendaciones.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-semibold text-gray-900">Recomendadas para ti</h2>
          </div>
          <div className="space-y-3">
            {recomendaciones.map((rec) => (
              <div key={rec.vacanteId} className="bg-white rounded-xl p-5 card-shadow hover:card-shadow-lg transition-all border-l-4 border-blue-500">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900">{rec.tituloVacante}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{rec.empresa}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {rec.razones.slice(0, 3).map((razon, i) => (<span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs">{razon}</span>))}
                    </div>
                  </div>
                  <div className="text-right ml-4 shrink-0">
                    <div className={`text-2xl font-bold ${rec.compatibilidad >= 80 ? 'text-emerald-600' : rec.compatibilidad >= 60 ? 'text-amber-600' : 'text-red-500'}`}>{rec.compatibilidad}%</div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">compatibilidad</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                  <button onClick={() => handlePostularse(rec.vacanteId)} className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">Postularme</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {vacantes.length > 0 && (
        <div>
          <h2 className="text-base font-semibold text-gray-900 mb-4">{recomendaciones.length > 0 ? 'Otras vacantes disponibles' : 'Todas las vacantes'}</h2>
          <div className="space-y-3">
            {vacantes.map((vacante) => (
              <div key={vacante.id} className="bg-white rounded-xl p-5 card-shadow hover:card-shadow-lg transition-all">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900">{vacante.titulo}</h3>
                    <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{vacante.descripcion?.slice(0, 120)}...</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {vacante.modalidad && <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"><MapPin className="w-3 h-3" />{vacante.modalidad}</span>}
                      {vacante.tipoContrato && <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"><Clock className="w-3 h-3" />{vacante.tipoContrato.replace('_', ' ')}</span>}
                    </div>
                  </div>
                  <button onClick={() => handlePostularse(vacante.id)} className="ml-4 shrink-0 px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">Postularme</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {recomendaciones.length === 0 && vacantes.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl card-shadow">
          <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No hay vacantes disponibles en este momento</p>
        </div>
      )}
    </div>
  );
}
