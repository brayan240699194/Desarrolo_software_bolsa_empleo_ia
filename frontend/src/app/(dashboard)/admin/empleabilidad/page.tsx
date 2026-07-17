'use client';

import { BarChart3, TrendingUp, Clock, DollarSign } from 'lucide-react';

export default function AdminEmpleabilidadPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Indicadores de Empleabilidad</h1><p className="text-gray-500 mt-1">Metricas de insercion laboral</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 card-shadow"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><TrendingUp className="w-5 h-5" /></div><div><p className="text-xs text-gray-500">Tasa de Empleabilidad</p><p className="text-xl font-bold text-gray-900">72%</p></div></div></div>
        <div className="bg-white rounded-xl p-5 card-shadow"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><Clock className="w-5 h-5" /></div><div><p className="text-xs text-gray-500">Tiempo Promedio</p><p className="text-xl font-bold text-gray-900">4.2 meses</p></div></div></div>
        <div className="bg-white rounded-xl p-5 card-shadow"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center"><DollarSign className="w-5 h-5" /></div><div><p className="text-xs text-gray-500">Salario Promedio</p><p className="text-xl font-bold text-gray-900">$650 USD</p></div></div></div>
      </div>
      <div className="bg-white rounded-xl p-12 card-shadow text-center">
        <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Graficas en desarrollo</p>
      </div>
    </div>
  );
}
