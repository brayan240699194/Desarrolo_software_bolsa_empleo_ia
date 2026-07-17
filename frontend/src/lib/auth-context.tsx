// ============================================
// CONTEXTO: Autenticacion
// Maneja el estado global de autenticacion
// del usuario en la aplicacion
// ============================================

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI } from './api';
import { Usuario } from '@/types';

// Tipo del contexto
interface AuthContextType {
  usuario: Usuario | null;
  cargando: boolean;
  login: (email: string, password: string) => Promise<void>;
  registro: (datos: {
    email: string;
    password: string;
    rol: string;
    nombre: string;
    telefono?: string;
  }) => Promise<void>;
  logout: () => void;
  estaAutenticado: boolean;
}

// Crear contexto con valores por defecto
const AuthContext = createContext<AuthContextType>({
  usuario: null,
  cargando: true,
  login: async () => {},
  registro: async () => {},
  logout: () => {},
  estaAutenticado: false,
});

// Hook para usar el contexto de autenticacion
export const useAuth = () => useContext(AuthContext);

// Proveedor del contexto
export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  // Verificar sesion al cargar la app
  useEffect(() => {
    const verificarSesion = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const datos = await authAPI.obtenerPerfil();
          setUsuario(datos);
        } catch {
          // Token invalido, limpiar
          localStorage.removeItem('token');
          localStorage.removeItem('usuario');
        }
      }
      setCargando(false);
    };
    verificarSesion();
  }, []);

  // Login
  const login = async (email: string, password: string) => {
    const resultado = await authAPI.login(email, password);
    localStorage.setItem('token', resultado.token);
    localStorage.setItem('usuario', JSON.stringify(resultado.usuario));
    setUsuario(resultado.usuario);

    // Redirigir segun el rol
    redirigirPorRol(resultado.usuario.rol);
  };

  // Registro
  const registro = async (datos: {
    email: string;
    password: string;
    rol: string;
    nombre: string;
    telefono?: string;
  }) => {
    await authAPI.registro(datos);
    // Despues del registro, hacer login automatico
    await login(datos.email, datos.password);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
    router.push('/login');
  };

  // Redirigir segun el rol del usuario
  const redirigirPorRol = (rol: string) => {
    switch (rol) {
      case 'estudiante':
        router.push('/estudiante/dashboard');
        break;
      case 'empresa':
        router.push('/empresa/dashboard');
        break;
      case 'administrador':
        router.push('/admin/dashboard');
        break;
      default:
        router.push('/');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        login,
        registro,
        logout,
        estaAutenticado: !!usuario,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
