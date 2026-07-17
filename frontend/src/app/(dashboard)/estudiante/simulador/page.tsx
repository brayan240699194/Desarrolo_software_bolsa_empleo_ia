'use client';

import { useState, useEffect } from 'react';
import { iaAPI } from '@/lib/api';
import { SimulacionCarrera } from '@/types';
import toast from 'react-hot-toast';
import { Route, Loader2, Clock, DollarSign, Target, RefreshCw } from 'lucide-react';

export default function SimuladorCarreraPage() {
  const [simulacion, setSimulacion] = useState<SimulacionCarrera[]>([]);
  const [cargando, setCargando] = useState(true);
  const [generando, setGenerando] = useState(false);

  useEffect(() => { cargarSimulacion(); }, []);

  const cargarSimulacion = async () => { try { const data = await iaAPI.simularCarrera(); setSimulacion(data); } catch {} finally { setCargando(false); } };

  const generarSimulacion = async () => { setGenerando(true); try { const data = await iaAPI.simularCarrera(); setSimulacion(data); toast.success('Simulacion generada'); } catch (error: any) { toast.error(error.response?.data?.error || 'Error al generar simulacion'); } finally { setGenerando(false); } };

  const formatoMoneda = (v: number) => new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Simulador de Carrera</h1>
        <p className="text-gray-500 mt-1">Visualiza tus posibles rutas profesionales y evolucion salarial</p>
      </div>

      {simulacion.length === 0 ? (
        <div className="bg-white rounded-xl p-12 card-shadow text-center">
          <Route className="w-16 h-16 text-blue-200 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Genera tu simulacion</h2>
          <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm">Nuestra IA analizara tu perfil para sugerirte rutas profesionales con evolucion salarial.</p>
          <button onClick={generarSimulacion} disabled={generando} className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {generando ? <><Loader2 className="w-4 h-4 animate-spin" /> Generando...</> : <><Route className="w-4 h-4" /> Generar Simulacion</>}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {simulacion.map((c, i) => (
            <div key={i} className="bg-white rounded-xl p-6 card-shadow">
              <div className="flex justify-between items-start mb-4">
                <div><h3 className="text-lg font-semibold text-gray-900">{c.tituloCarrera}</h3><p className="text-sm text-gray-500">{c.rolSugerido}</p></div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${c.probabilidadExito >= 70 ? 'bg-emerald-100 text-emerald-700' : c.probabilidadExito >= 40 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{c.probabilidadExito}% exito</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[{ label: 'Inicial', value: c.salarioEstimadoInicial }, { label: 'En 5 anios', value: c.salarioEstimado5Anos }, { label: 'En 10 anios', value: c.salarioEstimado10Anos }].map(({ label, value }, j) => (
                  <div key={j} className="bg-blue-50 rounded-lg p-3 text-center">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-0.5">{label}</p>
                    <p className="text-sm font-bold text-blue-700">{formatoMoneda(value)}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.habilidadesNecesarias.map((h, j) => (<span key={j} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{h}</span>))}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-xs"><Clock className="w-3 h-3" />{c.tiempoEstimadoLlegada}</span>
              </div>
            </div>
          ))}
          <div className="flex justify-center">
            <button onClick={generarSimulacion} disabled={generando} className="inline-flex items-center gap-2 px-5 py-2 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 disabled:opacity-50">
              {generando ? <><Loader2 className="w-4 h-4 animate-spin" /> Regenerando...</> : <><RefreshCw className="w-4 h-4" /> Regenerar</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
