'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  LayoutDashboard, User, Briefcase, FileText, Brain, Route,
  MessageSquare, Building2, Users, PlusCircle, BarChart3,
  LogOut, ChevronRight, Sparkles, Shield
} from 'lucide-react';

const menuItems: Record<string, { label: string; path: string; icon: any }[]> = {
  estudiante: [
    { label: 'Dashboard', path: '/estudiante/dashboard', icon: LayoutDashboard },
    { label: 'Mi Perfil', path: '/estudiante/perfil', icon: User },
    { label: 'Empleos', path: '/estudiante/empleos', icon: Briefcase },
    { label: 'Postulaciones', path: '/estudiante/postulaciones', icon: FileText },
    { label: 'Perfil IA', path: '/estudiante/perfil-ia', icon: Brain },
    { label: 'Simulador', path: '/estudiante/simulador', icon: Route },
    { label: 'Feedback', path: '/estudiante/feedback', icon: MessageSquare },
  ],
  empresa: [
    { label: 'Dashboard', path: '/empresa/dashboard', icon: LayoutDashboard },
    { label: 'Mi Empresa', path: '/empresa/perfil', icon: Building2 },
    { label: 'Vacantes', path: '/empresa/vacantes', icon: Briefcase },
    { label: 'Nueva Vacante', path: '/empresa/nueva-vacante', icon: PlusCircle },
    { label: 'Postulaciones', path: '/empresa/postulaciones', icon: Users },
    { label: 'Candidatos', path: '/empresa/candidatos', icon: User },
  ],
  administrador: [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Usuarios', path: '/admin/usuarios', icon: Users },
    { label: 'Empresas', path: '/admin/empresas', icon: Building2 },
    { label: 'Empleabilidad', path: '/admin/empleabilidad', icon: BarChart3 },
    { label: 'Reportes', path: '/admin/reportes', icon: FileText },
  ],
};

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { usuario, logout } = useAuth();
  const items = menuItems[usuario?.rol || 'estudiante'];

  const rolLabel: Record<string, string> = {
    estudiante: 'Estudiante',
    empresa: 'Empresa',
    administrador: 'Admin',
  };

  const rolColor: Record<string, string> = {
    estudiante: 'bg-blue-600',
    empresa: 'bg-emerald-600',
    administrador: 'bg-violet-600',
  };

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-gray-900 text-sm block leading-tight">Bolsa de Empleo</span>
            <span className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">AI Platform</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {items.map((item) => {
          const active = pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                active
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`w-[18px] h-[18px] ${active ? 'text-blue-600' : 'text-gray-400'}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {active && <ChevronRight className="w-4 h-4 text-blue-400" />}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center gap-3 px-3 py-2.5 mb-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${rolColor[usuario?.rol || 'estudiante']}`}>
            {usuario?.nombre?.charAt(0)?.toUpperCase() || '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{usuario?.nombre || 'Usuario'}</p>
            <p className="text-[11px] text-gray-400">{rolLabel[usuario?.rol || 'estudiante']}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-150"
        >
          <LogOut className="w-[18px] h-[18px]" />
          <span>Cerrar sesion</span>
        </button>
      </div>
    </aside>
  );
}
