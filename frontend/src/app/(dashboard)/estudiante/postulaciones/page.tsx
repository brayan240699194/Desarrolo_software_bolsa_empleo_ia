'use client';

import { useState, useEffect } from 'react';
import { postulacionAPI } from '@/lib/api';
import { Postulacion } from '@/types';
import toast from 'react-hot-toast';
import { Loader2, FileText, XCircle } from 'lucide-react';

export default function MisPostulacionesPage() {
  const [postulaciones, setPostulaciones] = useState<Postulacion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [filtro, setFiltro] = useState('todas');

  useEffect(() => { cargarPostulaciones(); }, []);

  const cargarPostulaciones = async () => {
    try { const data = await postulacionAPI.misPostulaciones(); setPostulaciones(data); } catch {} finally { setCargando(false); }
  };

  const handleRetirar = async (id: string) => {
    try { await postulacionAPI.retirar(id); toast.success('Postulacion retirada'); cargarPostulaciones(); } catch (error: any) { toast.error(error.response?.data?.error || 'Error al retirar'); }
  };

  const postulacionesFiltradas = filtro === 'todas' ? postulaciones : postulaciones.filter((p) => p.estado === filtro);

  const filtros = [
    { key: 'todas', label: 'Todas' },
    { key: 'enviada', label: 'Enviada' },
    { key: 'en_revision', label: 'En Revision' },
    { key: 'entrevista', label: 'Entrevista' },
    { key: 'seleccionado', label: 'Seleccionado' },
    { key: 'rechazado', label: 'Rechazado' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mis Postulaciones</h1>
        <p className="text-gray-500 mt-1">Seguimiento de tus postulaciones a empleos</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filtros.map(({ key, label }) => (
          <button key={key} onClick={() => setFiltro(key)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filtro === key ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>{label}</button>
        ))}
      </div>

      {cargando ? (
        <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>
      ) : postulacionesFiltradas.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl card-shadow">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No hay postulaciones {filtro !== 'todas' ? 'con este estado' : ''}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {postulacionesFiltradas.map((post) => (
            <div key={post.id} className="bg-white rounded-xl p-5 card-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">Postulacion #{post.id.slice(0, 8)}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{new Date(post.fechaPostulacion).toLocaleDateString('es-EC')}</p>
                  <div className="flex gap-3 mt-2">
                    {post.scoreCompatibilidad && <span className="text-xs text-blue-600 font-medium">Compatibilidad: {post.scoreCompatibilidad}%</span>}
                    {post.probabilidadExito && <span className="text-xs text-emerald-600 font-medium">Exito: {post.probabilidadExito}</span>}
                  </div>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${getEstadoColor(post.estado)}`}>{getEstadoLabel(post.estado)}</span>
                  {(post.estado === 'enviada' || post.estado === 'en_revision') && (
                    <button onClick={() => handleRetirar(post.id)} className="flex items-center gap-1 mt-2 text-xs text-red-600 hover:text-red-700 ml-auto"><XCircle className="w-3 h-3" />Retirar</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function getEstadoColor(estado: string): string { const c: Record<string, string> = { enviada: 'bg-blue-100 text-blue-700', en_revision: 'bg-amber-100 text-amber-700', preseleccionado: 'bg-violet-100 text-violet-700', entrevista: 'bg-indigo-100 text-indigo-700', seleccionado: 'bg-emerald-100 text-emerald-700', rechazado: 'bg-red-100 text-red-700', retirado: 'bg-gray-100 text-gray-700' }; return c[estado] || 'bg-gray-100 text-gray-700'; }
function getEstadoLabel(estado: string): string { const l: Record<string, string> = { enviada: 'Enviada', en_revision: 'En Revision', preseleccionado: 'Preseleccionado', entrevista: 'Entrevista', seleccionado: 'Seleccionado', rechazado: 'Rechazado', retirado: 'Retirado' }; return l[estado] || estado; }
