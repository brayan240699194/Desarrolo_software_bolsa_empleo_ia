'use client';

import { FileText } from 'lucide-react';

export default function AdminReportesPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Reportes</h1><p className="text-gray-500 mt-1">Genera reportes de la plataforma</p></div>
      <div className="bg-white rounded-xl p-12 card-shadow text-center">
        <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Generacion de reportes en desarrollo</p>
      </div>
    </div>
  );
}
