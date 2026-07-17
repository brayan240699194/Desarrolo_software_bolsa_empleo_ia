'use client';

import { useRouter } from 'next/navigation';
import { Sparkles, Brain, Target, TrendingUp, ArrowRight, GraduationCap, Building2, Shield } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center"><Sparkles className="w-5 h-5 text-white" /></div>
          <span className="font-bold text-gray-900">Bolsa de Empleo AI</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/login')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Iniciar Sesion</button>
          <button onClick={() => router.push('/registro')} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Registrarse</button>
        </div>
      </nav>

      <section className="px-6 py-24 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium mb-6"><Sparkles className="w-3 h-3" /> Impulsado por Inteligencia Artificial</div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">Conectando talento<br />con las mejores oportunidades</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">Analizamos tu perfil academico y profesional para recomendarte empleos con alta probabilidad de exito.</p>
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => router.push('/registro')} className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">Comenzar ahora <ArrowRight className="w-4 h-4" /></button>
          <button onClick={() => router.push('/login')} className="px-6 py-3 text-gray-600 font-medium rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">Ya tengo cuenta</button>
        </div>
      </section>

      <section className="px-6 py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Como funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: GraduationCap, title: 'Crea tu perfil', desc: 'Registra tu informacion academica, habilidades e intereses profesionales.' },
              { icon: Brain, title: 'IA analiza tu perfil', desc: 'Nuestra inteligencia artificial evalua tu empleabilidad y genera recomendaciones.' },
              { icon: Target, title: 'Encuentra empleo', desc: 'Postulate a vacantes compatibles con alta probabilidad de exito.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="bg-white rounded-xl p-6 card-shadow text-center">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4"><Icon className="w-6 h-6" /></div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">Para quién es</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: GraduationCap, title: 'Estudiantes y Egresados', desc: 'Accede a recomendaciones personalizadas y simulaciones de carrera.', color: 'bg-blue-50 text-blue-600' },
              { icon: Building2, title: 'Empresas', desc: 'Publica vacantes y encuentra candidatos ideales con matching inteligente.', color: 'bg-emerald-50 text-emerald-600' },
              { icon: Shield, title: 'Administradores', desc: 'Monitorea indicadores de empleabilidad y genera reportes del sistema.', color: 'bg-violet-50 text-violet-600' },
            ].map(({ icon: Icon, title, desc, color }, i) => (
              <div key={i} className="bg-white rounded-xl p-6 card-shadow">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}><Icon className="w-6 h-6" /></div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-400">Bolsa de Empleo AI - Plataforma de orientacion laboral con IA</p>
      </footer>
    </div>
  );
}
