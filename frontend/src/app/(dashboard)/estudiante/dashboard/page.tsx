'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { iaAPI, postulacionAPI } from '@/lib/api';
import { RecomendacionEmpleo, Postulacion, PerfilIA } from '@/types';
import toast from 'react-hot-toast';
import { TrendingUp, FileText, Briefcase, Brain, ArrowRight, Loader2, Target, Zap } from 'lucide-react';

export default function EstudianteDashboard() {
  const router = useRouter();
  const [recomendaciones, setRecomendaciones] = useState<RecomendacionEmpleo[]>([]);
  const [postulaciones, setPostulaciones] = useState<Postulacion[]>([]);
  const [perfilIA, setPerfilIA] = useState<PerfilIA | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    try {
      const [recs, posts, perfil] = await Promise.allSettled([
        iaAPI.recomendaciones(), postulacionAPI.misPostulaciones(), iaAPI.obtenerPerfil(),
      ]);
      if (recs.status === 'fulfilled') setRecomendaciones(recs.value.slice(0, 5));
      if (posts.status === 'fulfilled') setPostulaciones(posts.value);
      if (perfil.status === 'fulfilled' && perfil.value?.tipoPerfil) setPerfilIA(perfil.value);
    } catch { console.error('Error al cargar datos'); } finally { setCargando(false); }
  };

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  const stats = [
    { label: 'Score Empleabilidad', value: perfilIA?.scoreEmpleabilidad?.toString() || '--', suffix: '%', icon: TrendingUp, color: 'bg-blue-50 text-blue-600' },
    { label: 'Postulaciones', value: postulaciones.length.toString(), icon: FileText, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Recomendados', value: recomendaciones.length.toString(), icon: Briefcase, color: 'bg-violet-50 text-violet-600' },
    { label: 'Perfil IA', value: perfilIA ? 'Activo' : 'Pendiente', icon: Brain, color: perfilIA ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mi Dashboard</h1>
        <p className="text-gray-500 mt-1">Bienvenido a tu espacio profesional</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-white rounded-xl p-5 card-shadow">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}><Icon className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs text-gray-500">{s.label}</p>
                  <p className="text-xl font-bold text-gray-900">{s.value}{(s as any).suffix || ''}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-gray-900">Empleos Recomendados</h2>
            <button onClick={() => router.push('/estudiante/empleos')} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">Ver todos <ArrowRight className="w-3 h-3" /></button>
          </div>
          {recomendaciones.length === 0 ? (
            <div className="text-center py-8">
              <Target className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Aun no hay recomendaciones.</p>
              <button onClick={() => router.push('/estudiante/perfil')} className="text-sm text-blue-600 hover:underline mt-1">Completa tu perfil</button>
            </div>
          ) : (
            <div className="space-y-2">
              {recomendaciones.map((rec) => (
                <div key={rec.vacanteId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => router.push('/estudiante/empleos')}>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{rec.tituloVacante}</p>
                    <p className="text-xs text-gray-500 truncate">{rec.empresa}</p>
                  </div>
                  <span className={`ml-3 shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${rec.compatibilidad >= 80 ? 'bg-emerald-100 text-emerald-700' : rec.compatibilidad >= 60 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{rec.compatibilidad}%</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-gray-900">Mis Postulaciones</h2>
            <button onClick={() => router.push('/estudiante/postulaciones')} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">Ver todas <ArrowRight className="w-3 h-3" /></button>
          </div>
          {postulaciones.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No te has postulado aun.</p>
              <button onClick={() => router.push('/estudiante/empleos')} className="text-sm text-blue-600 hover:underline mt-1">Explorar empleos</button>
            </div>
          ) : (
            <div className="space-y-2">
              {postulaciones.slice(0, 5).map((post) => (
                <div key={post.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Postulacion #{post.id.slice(0, 8)}</p>
                    <p className="text-xs text-gray-500">{new Date(post.fechaPostulacion).toLocaleDateString('es-EC')}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getEstadoColor(post.estado)}`}>{post.estado.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {perfilIA && (
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Tu Perfil Inteligente</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-gray-500 mb-1">Tipo de Perfil</p>
              <p className="font-medium text-gray-900 text-sm">{perfilIA.tipoPerfil}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Fortalezas Principales</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {perfilIA.fortalezas.slice(0, 3).map((f, i) => (
                  <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-xs">{f}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Tendencia</p>
              <div className="flex items-center gap-1">
                <Zap className={`w-4 h-4 ${perfilIA.tendencia === 'ascendente' ? 'text-emerald-500' : perfilIA.tendencia === 'descendente' ? 'text-red-500' : 'text-gray-400'}`} />
                <p className={`text-sm font-medium ${perfilIA.tendencia === 'ascendente' ? 'text-emerald-600' : perfilIA.tendencia === 'descendente' ? 'text-red-600' : 'text-gray-600'}`}>
                  {perfilIA.tendencia === 'ascendente' ? 'Ascendente' : perfilIA.tendencia === 'descendente' ? 'Necesita atencion' : 'Estable'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getEstadoColor(estado: string): string {
  const colores: Record<string, string> = { enviada: 'bg-blue-100 text-blue-700', en_revision: 'bg-amber-100 text-amber-700', preseleccionado: 'bg-violet-100 text-violet-700', entrevista: 'bg-indigo-100 text-indigo-700', seleccionado: 'bg-emerald-100 text-emerald-700', rechazado: 'bg-red-100 text-red-700', retirado: 'bg-gray-100 text-gray-700' };
  return colores[estado] || 'bg-gray-100 text-gray-700';
}
