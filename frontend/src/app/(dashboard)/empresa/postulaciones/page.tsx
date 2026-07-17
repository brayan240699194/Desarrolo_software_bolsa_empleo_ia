'use client';

import { useState, useEffect } from 'react';
import { postulacionAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { Loader2, Users, CheckCircle, XCircle } from 'lucide-react';

export default function PostulacionesEmpresaPage() {
  const [postulaciones, setPostulaciones] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => { cargarPostulaciones(); }, []);

  const cargarPostulaciones = async () => {
    try { const data = await postulacionAPI.misPostulaciones(); setPostulaciones(data); } catch {} finally { setCargando(false); }
  };

  const actualizarEstado = async (id: string, estado: string) => {
    try { await postulacionAPI.actualizarEstado(id, estado); toast.success('Estado actualizado'); cargarPostulaciones(); } catch (error: any) { toast.error(error.response?.data?.error || 'Error'); }
  };

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Postulaciones</h1><p className="text-gray-500 mt-1">Gestiona las postulaciones recibidas</p></div>

      {postulaciones.length === 0 ? (
        <div className="bg-white rounded-xl p-12 card-shadow text-center"><Users className="w-12 h-12 text-gray-300 mx-auto mb-3" /><p className="text-gray-500">No hay postulaciones aun</p></div>
      ) : (
        <div className="space-y-3">
          {postulaciones.map((post) => (
            <div key={post.id} className="bg-white rounded-xl p-5 card-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">Postulacion #{post.id?.slice(0, 8)}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Fecha: {new Date(post.fechaPostulacion).toLocaleDateString('es-EC')}</p>
                  {post.scoreCompatibilidad && <p className="text-xs text-blue-600 mt-1 font-medium">Compatibilidad: {post.scoreCompatibilidad}%</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <button onClick={() => actualizarEstado(post.id, 'seleccionado')} className="p-2 text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors" title="Seleccionar"><CheckCircle className="w-4 h-4" /></button>
                  <button onClick={() => actualizarEstado(post.id, 'rechazado')} className="p-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors" title="Rechazar"><XCircle className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
