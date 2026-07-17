'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { vacanteAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Loader2, Save } from 'lucide-react';

export default function NuevaVacantePage() {
  const router = useRouter();
  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '', descripcion: '', requisitos: '', responsabilidades: '',
    tipoContrato: 'tiempo_completo', modalidad: 'hibrido', ubicacion: '',
    salarioMin: '', salarioMax: '', experienciaRequerida: 'junior',
    carreraRequerida: '', vacantesDisponibles: '1',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setGuardando(true);
    try {
      await vacanteAPI.crear({ ...formData, salarioMin: formData.salarioMin ? parseFloat(formData.salarioMin) : undefined, salarioMax: formData.salarioMax ? parseFloat(formData.salarioMax) : undefined, vacantesDisponibles: parseInt(formData.vacantesDisponibles) || 1 });
      toast.success('Vacante publicada exitosamente'); router.push('/empresa/vacantes');
    } catch (error: any) { toast.error(error.response?.data?.error || 'Error al crear vacante'); } finally { setGuardando(false); }
  };

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><ArrowLeft className="w-5 h-5" /></button>
        <div><h1 className="text-2xl font-bold text-gray-900">Nueva Vacante</h1><p className="text-gray-500 mt-0.5">Publica una oferta laboral</p></div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 card-shadow space-y-5">
        <div><label className={labelClass}>Titulo del Cargo *</label><input type="text" name="titulo" value={formData.titulo} onChange={handleChange} required className={inputClass} placeholder="Ej: Desarrollador Frontend Junior" /></div>
        <div><label className={labelClass}>Descripcion *</label><textarea name="descripcion" value={formData.descripcion} onChange={handleChange} required rows={3} className={inputClass + " resize-none"} placeholder="Describe las funciones principales..." /></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelClass}>Tipo de Contrato</label><select name="tipoContrato" value={formData.tipoContrato} onChange={handleChange} className={inputClass}><option value="tiempo_completo">Tiempo completo</option><option value="medio_tiempo">Medio tiempo</option><option value="pasantia">Pasantia</option><option value="freelance">Freelance</option></select></div>
          <div><label className={labelClass}>Modalidad</label><select name="modalidad" value={formData.modalidad} onChange={handleChange} className={inputClass}><option value="remoto">Remoto</option><option value="presencial">Presencial</option><option value="hibrido">Hibrido</option></select></div>
          <div><label className={labelClass}>Ubicacion</label><input type="text" name="ubicacion" value={formData.ubicacion} onChange={handleChange} className={inputClass} placeholder="Ej: Guayaquil" /></div>
          <div><label className={labelClass}>Experiencia</label><select name="experienciaRequerida" value={formData.experienciaRequerida} onChange={handleChange} className={inputClass}><option value="sin_experiencia">Sin experiencia</option><option value="junior">Junior</option><option value="mid">Mid</option><option value="senior">Senior</option></select></div>
          <div><label className={labelClass}>Salario Min (USD)</label><input type="number" name="salarioMin" value={formData.salarioMin} onChange={handleChange} className={inputClass} placeholder="Ej: 500" /></div>
          <div><label className={labelClass}>Salario Max (USD)</label><input type="number" name="salarioMax" value={formData.salarioMax} onChange={handleChange} className={inputClass} placeholder="Ej: 800" /></div>
        </div>
        <div className="flex justify-end pt-2">
          <button type="submit" disabled={guardando} className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {guardando ? 'Publicando...' : 'Publicar Vacante'}
          </button>
        </div>
      </form>
    </div>
  );
}
