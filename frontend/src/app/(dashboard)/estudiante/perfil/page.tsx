'use client';

import { useState, useEffect } from 'react';
import { estudianteAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { Save, GraduationCap, Briefcase, MapPin, Loader2 } from 'lucide-react';

export default function PerfilEstudiantePage() {
  const [formData, setFormData] = useState({
    universidad: '',
    facultad: '',
    carrera: '',
    semestreActual: '',
    promedio: '',
    esEgresado: false,
    fechaGraduacion: '',
    anosExperiencia: '',
    resumenPerfil: '',
    ciudad: '',
  });
  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [perfilExiste, setPerfilExiste] = useState(false);

  useEffect(() => { cargarPerfil(); }, []);

  const cargarPerfil = async () => {
    try {
      const perfil = await estudianteAPI.obtenerPerfil();
      if (perfil && perfil.id) {
        setPerfilExiste(true);
        setFormData({
          universidad: perfil.universidad || '',
          facultad: perfil.facultad || '',
          carrera: perfil.carrera || '',
          semestreActual: perfil.semestreActual?.toString() || '',
          promedio: perfil.promedio?.toString() || '',
          esEgresado: perfil.esEgresado || false,
          fechaGraduacion: perfil.fechaGraduacion?.split('T')[0] || '',
          anosExperiencia: perfil.anosExperiencia?.toString() || '',
          resumenPerfil: perfil.resumenPerfil || '',
          ciudad: perfil.ciudad || '',
        });
      }
    } catch {
      setPerfilExiste(false);
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    const payload = {
      ...formData,
      semestreActual: formData.semestreActual ? parseInt(formData.semestreActual) : undefined,
      promedio: formData.promedio ? parseFloat(formData.promedio) : undefined,
      anosExperiencia: formData.anosExperiencia ? parseInt(formData.anosExperiencia) : 0,
    };
    try {
      if (perfilExiste) {
        await estudianteAPI.actualizarPerfil(payload);
        toast.success('Perfil actualizado correctamente');
      } else {
        await estudianteAPI.guardarPerfil(payload);
        setPerfilExiste(true);
        toast.success('Perfil creado correctamente');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Error al guardar perfil');
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mi Perfil Academico</h1>
        <p className="text-gray-500 mt-1">Completa tu perfil para obtener mejores recomendaciones de empleo</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl p-6 card-shadow space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-semibold text-gray-900">Informacion Academica</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'universidad', label: 'Universidad', placeholder: 'Ej: Universidad Nacional' },
              { name: 'facultad', label: 'Facultad', placeholder: 'Ej: Ingenieria' },
              { name: 'carrera', label: 'Carrera', placeholder: 'Ej: Ingenieria de Sistemas' },
              { name: 'ciudad', label: 'Ciudad', placeholder: 'Ej: Guayaquil', icon: MapPin },
            ].map(({ name, label, placeholder }) => (
              <div key={name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input
                  type="text"
                  name={name}
                  value={(formData as any)[name]}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder={placeholder}
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Semestre Actual</label>
              <input type="number" name="semestreActual" value={formData.semestreActual} onChange={handleChange} min="1" max="20" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Ej: 8" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Promedio (0-5)</label>
              <input type="number" name="promedio" value={formData.promedio} onChange={handleChange} min="0" max="5" step="0.01" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Ej: 4.2" />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="esEgresado" checked={formData.esEgresado} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
            <span className="text-sm font-medium text-gray-700">Soy egresado / graduado</span>
          </label>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow space-y-6 mt-6">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-semibold text-gray-900">Perfil Profesional</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Anos de Experiencia</label>
              <input type="number" name="anosExperiencia" value={formData.anosExperiencia} onChange={handleChange} min="0" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Ej: 2" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Resumen de Perfil</label>
            <textarea name="resumenPerfil" value={formData.resumenPerfil} onChange={handleChange} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none" placeholder="Describe brevemente tu perfil profesional, objetivos y aspiraciones..." />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button type="submit" disabled={guardando} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            {guardando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {guardando ? 'Guardando...' : perfilExiste ? 'Actualizar Perfil' : 'Guardar Perfil'}
          </button>
        </div>
      </form>
    </div>
  );
}
