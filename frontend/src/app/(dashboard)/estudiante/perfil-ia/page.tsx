'use client';

import { useState, useEffect } from 'react';
import { iaAPI } from '@/lib/api';
import { PerfilIA } from '@/types';
import toast from 'react-hot-toast';
import { Brain, Loader2, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function PerfilIAPage() {
  const [perfil, setPerfil] = useState<PerfilIA | null>(null);
  const [cargando, setCargando] = useState(true);
  const [generando, setGenerando] = useState(false);

  useEffect(() => { cargarPerfil(); }, []);

  const cargarPerfil = async () => {
    try { const data = await iaAPI.obtenerPerfil(); if (data?.tipoPerfil) setPerfil(data); } catch {} finally { setCargando(false); }
  };

  const generarPerfil = async () => {
    setGenerando(true);
    try { const data = await iaAPI.generarPerfil(); setPerfil(data); toast.success('Perfil IA generado correctamente'); } catch (error: any) { toast.error(error.response?.data?.error || 'Error al generar perfil IA'); } finally { setGenerando(false); }
  };

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mi Perfil Inteligente</h1>
        <p className="text-gray-500 mt-1">Analisis generado por IA de tu perfil profesional</p>
      </div>

      {!perfil ? (
        <div className="bg-white rounded-xl p-12 card-shadow text-center">
          <Brain className="w-16 h-16 text-blue-200 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Aun no tienes perfil IA</h2>
          <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm">Nuestra IA analizara tu perfil academico, habilidades e intereses para generar un diagnostico personalizado.</p>
          <button onClick={generarPerfil} disabled={generando} className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50">
            {generando ? <><Loader2 className="w-4 h-4 animate-spin" /> Generando...</> : <><Brain className="w-4 h-4" /> Generar Mi Perfil IA</>}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-blue-200 text-xs uppercase tracking-wide mb-1">Tu perfil profesional es</p>
                <h2 className="text-2xl font-bold">{perfil.tipoPerfil}</h2>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-xs uppercase tracking-wide mb-1">Score</p>
                <p className="text-4xl font-bold">{perfil.scoreEmpleabilidad}%</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  {perfil.tendencia === 'ascendente' && <><TrendingUp className="w-4 h-4 text-emerald-300" /><span className="text-sm text-emerald-300">Ascendente</span></>}
                  {perfil.tendencia === 'estable' && <><Minus className="w-4 h-4 text-blue-200" /><span className="text-sm text-blue-200">Estable</span></>}
                  {perfil.tendencia === 'descendente' && <><TrendingDown className="w-4 h-4 text-red-300" /><span className="text-sm text-red-300">Atencion</span></>}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-5 card-shadow">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Fortalezas</h3>
              <div className="space-y-1.5">{perfil.fortalezas.map((f, i) => (<div key={i} className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg text-sm text-gray-700">{f}</div>))}</div>
            </div>
            <div className="bg-white rounded-xl p-5 card-shadow">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-500" /> Areas de Mejora</h3>
              <div className="space-y-1.5">{perfil.debilidades.map((d, i) => (<div key={i} className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg text-sm text-gray-700">{d}</div>))}</div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 card-shadow">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Analisis de Habilidades</h3>
            <div className="space-y-2">
              {perfil.habilidades.map((hab, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-900 text-sm">{hab.nombre}</span>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded text-xs">{hab.nivelActual}</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">{hab.nivelRecomendado}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <button onClick={generarPerfil} disabled={generando} className="inline-flex items-center gap-2 px-5 py-2 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50">
              {generando ? <><Loader2 className="w-4 h-4 animate-spin" /> Regenerando...</> : <><RefreshCw className="w-4 h-4" /> Regenerar Perfil IA</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
