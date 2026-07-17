'use client';

import { useState, useEffect } from 'react';
import { Loader2, Users } from 'lucide-react';

export default function CandidatosPage() {
  const [cargando, setCargando] = useState(true);

  useEffect(() => { setTimeout(() => setCargando(false), 500); }, []);

  if (cargando) return <div className="flex items-center justify-center h-96"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Candidatos</h1><p className="text-gray-500 mt-1">Candidatos que se han postulado a tus vacantes</p></div>
      <div className="bg-white rounded-xl p-12 card-shadow text-center">
        <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">Los candidatos apareceran cuando recibas postulaciones</p>
      </div>
    </div>
  );
}
