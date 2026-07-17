'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Sparkles, Loader2, Mail, Lock, User, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegistroPage() {
  const router = useRouter();
  const { registro } = useAuth();
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '', confirmarPassword: '', rol: 'estudiante', telefono: '' });
  const [cargando, setCargando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmarPassword) { toast.error('Las contrasenas no coinciden'); return; }
    if (formData.password.length < 6) { toast.error('Minimo 6 caracteres'); return; }
    setCargando(true);
    try {
      await registro({ email: formData.email, password: formData.password, rol: formData.rol, nombre: formData.nombre, telefono: formData.telefono || undefined });
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Error al registrar');
    } finally { setCargando(false); }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-12 flex-col justify-center">
        <div className="max-w-md">
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center"><Sparkles className="w-5 h-5 text-white" /></div>
            <span className="text-white font-bold text-xl">Bolsa de Empleo AI</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">Unete a la plataforma inteligente</h2>
          <p className="text-blue-200 leading-relaxed mb-8">Crea tu cuenta y permite que nuestra IA analice tu perfil para recomendarte las mejores oportunidades.</p>
          <div className="space-y-3">
            {['Perfil inteligente personalizado', 'Recomendaciones de empleo por IA', 'Prediccion de exito laboral', 'Feedback y orientacion continua'].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-blue-200 text-sm"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />{item}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Crear Cuenta</h1>
          <p className="text-gray-500 text-sm mb-8">Completa el formulario para registrarte</p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Cuenta</label>
              <select name="rol" value={formData.rol} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                <option value="estudiante">Estudiante / Egresado</option><option value="empresa">Empresa</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
              <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Tu nombre" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electronico</label>
              <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="tu@email.com" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefono (opcional)</label>
              <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="+593 99 123 4567" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contrasena</label>
              <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="password" name="password" value={formData.password} onChange={handleChange} required minLength={6} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Minimo 6 caracteres" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Contrasena</label>
              <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="password" name="confirmarPassword" value={formData.confirmarPassword} onChange={handleChange} required className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" placeholder="Repite tu contrasena" /></div>
            </div>
            <button type="submit" disabled={cargando} className="w-full py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 mt-2">
              {cargando ? <><Loader2 className="w-4 h-4 animate-spin" /> Creando...</> : 'Crear Cuenta'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Ya tienes cuenta?{' '}
            <button onClick={() => router.push('/login')} className="text-blue-600 font-medium hover:text-blue-700">Inicia sesion</button>
          </p>
        </div>
      </div>
    </div>
  );
}
