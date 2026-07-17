'use client';

import { useState, useEffect } from 'react';
import { iaAPI } from '@/lib/api';
import { FeedbackIA } from '@/types';
import toast from 'react-hot-toast';
import { MessageSquare, Loader2, AlertCircle, Clock, Sparkles } from 'lucide-react';

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<FeedbackIA[]>([]);
  const [cargando, setCargando] = useState(true);
  const [generando, setGenerando] = useState(false);

  useEffect(() => { cargarFeedback(); }, []);

  const cargarFeedback = async () => {
    try { const data = await iaAPI.feedback('general'); if (data?.titulo) setFeedbacks([data]); } catch {} finally { setCargando(false); }
  };

  const generarFeedback = async (ctx: string) => {
    setGenerando(true);
    try { const data = await iaAPI.feedback(ctx); setFeedbacks((prev) => [data, ...prev]); toast.success('Feedback generado'); } catch (error: any) { toast.error(error.response?.data?.error || 'Error al generar feedback'); } finally { setGenerando(false); }
  };

  const contextos = [
    { ctx: 'habilidades', label: 'Habilidades', color: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' },
    { ctx: 'carrera', label: 'Orientacion de Carrera', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' },
    { ctx: 'perfil', label: 'Mejora de Perfil', color: 'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100' },
    { ctx: 'general', label: 'Feedback General', color: 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100' },
  ];

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Retroalimentacion IA</h1>
        <p className="text-gray-500 mt-1">Orientacion personalizada para mejorar tu perfil profesional</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {contextos.map(({ ctx, label, color }) => (
          <button key={ctx} onClick={() => generarFeedback(ctx)} disabled={generando} className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-medium transition-colors disabled:opacity-50 ${color}`}>
            {generando ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            {label}
          </button>
        ))}
      </div>

      {feedbacks.length === 0 ? (
        <div className="bg-white rounded-xl p-12 card-shadow text-center">
          <MessageSquare className="w-16 h-16 text-blue-200 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Solicita tu feedback</h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm">Usa los botones superiores para recibir retroalimentacion sobre diferentes aspectos de tu perfil.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {feedbacks.map((fb, i) => (
            <div key={i} className="bg-white rounded-xl p-5 card-shadow border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">{fb.tipo}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">{fb.titulo}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">{fb.mensaje}</p>
              {fb.impactoEstimado && <p className="text-xs text-emerald-600 font-medium mb-3 flex items-center gap-1"><Target className="w-3 h-3" /> Impacto: {fb.impactoEstimado}</p>}
              {fb.accionesRecomendadas?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <h4 className="text-xs font-semibold text-gray-900 mb-2 uppercase tracking-wide">Acciones Recomendadas</h4>
                  <div className="space-y-1.5">
                    {fb.accionesRecomendadas.map((a, j) => (
                      <div key={j} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${a.prioridad === 'alta' ? 'bg-red-500' : a.prioridad === 'media' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                          <span className="text-sm text-gray-700">{a.accion}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-3">
                          <span className="inline-flex items-center gap-1 text-[10px] text-gray-500"><Clock className="w-3 h-3" />{a.tiempoEstimado}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${a.prioridad === 'alta' ? 'bg-red-100 text-red-700' : a.prioridad === 'media' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>{a.prioridad}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
