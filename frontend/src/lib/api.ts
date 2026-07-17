// ============================================
// CLIENTE API: Comunicacion con el backend
// Maneja peticiones HTTP y tokens de autenticacion
// ============================================

import axios from 'axios';

// Crear instancia de axios con configuracion base
const api = axios.create({
  baseURL: '/api',  // Usa rewrite de next.config.js para llegar al backend
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: Agregar token a cada peticion
api.interceptors.request.use((config) => {
  // Obtener token del localStorage
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Interceptor: Manejar errores de autenticacion
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el token expiro, redirigir al login
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ============================================
// FUNCIONES DE AUTENTICACION
// ============================================

export const authAPI = {
  // Registrar nuevo usuario
  registro: async (datos: {
    email: string;
    password: string;
    rol: string;
    nombre: string;
    telefono?: string;
  }) => {
    const response = await api.post('/auth/registro', datos);
    return response.data;
  },

  // Iniciar sesion
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Obtener perfil del usuario actual
  obtenerPerfil: async () => {
    const response = await api.get('/auth/perfil');
    return response.data;
  },
};

// ============================================
// FUNCIONES DE ESTUDIANTES
// ============================================

export const estudianteAPI = {
  // Crear o actualizar perfil
  guardarPerfil: async (datos: any) => {
    const response = await api.post('/estudiantes/perfil', datos);
    return response.data;
  },

  actualizarPerfil: async (datos: any) => {
    const response = await api.put('/estudiantes/perfil', datos);
    return response.data;
  },

  obtenerPerfil: async () => {
    const response = await api.get('/estudiantes/perfil');
    return response.data;
  },
};

// ============================================
// FUNCIONES DE VACANTES
// ============================================

export const vacanteAPI = {
  // Listar vacantes con filtros
  listar: async (filtros?: Record<string, string>) => {
    const response = await api.get('/vacantes', { params: filtros });
    return response.data;
  },

  // Buscar vacantes
  buscar: async (termino: string) => {
    const response = await api.get('/vacantes/buscar', { params: { q: termino } });
    return response.data;
  },

  // Obtener detalle de vacante
  obtener: async (id: string) => {
    const response = await api.get(`/vacantes/${id}`);
    return response.data;
  },

  // Crear vacante (empresa)
  crear: async (datos: any) => {
    const response = await api.post('/vacantes', datos);
    return response.data;
  },

  // Obtener mis vacantes (empresa)
  misVacantes: async () => {
    const response = await api.get('/vacantes/mis-vacantes');
    return response.data;
  },
};

// ============================================
// FUNCIONES DE POSTULACIONES
// ============================================

export const postulacionAPI = {
  // Postularse a una vacante
  postularse: async (vacanteId: string, cartaPresentacion?: string) => {
    const response = await api.post('/postulaciones', { vacanteId, cartaPresentacion });
    return response.data;
  },

  // Ver mis postulaciones
  misPostulaciones: async () => {
    const response = await api.get('/postulaciones/mis-postulaciones');
    return response.data;
  },

  // Retirar postulacion
  retirar: async (id: string) => {
    const response = await api.put(`/postulaciones/${id}/retirar`);
    return response.data;
  },

  // Actualizar estado (empresa)
  actualizarEstado: async (id: string, estado: string, notas?: string) => {
    const response = await api.put(`/postulaciones/${id}/estado`, { estado, notas });
    return response.data;
  },

  // Ver postulaciones de una vacante (empresa)
  porVacante: async (vacanteId: string) => {
    const response = await api.get(`/postulaciones/vacante/${vacanteId}`);
    return response.data;
  },
};

// ============================================
// FUNCIONES DE INTELIGENCIA ARTIFICIAL
// ============================================

export const iaAPI = {
  // Generar perfil inteligente
  generarPerfil: async () => {
    const response = await api.post('/ia/perfil');
    return response.data;
  },

  // Obtener perfil IA guardado
  obtenerPerfil: async () => {
    const response = await api.get('/ia/perfil');
    return response.data;
  },

  // Obtener recomendaciones de empleo
  recomendaciones: async () => {
    const response = await api.get('/ia/recomendaciones');
    return response.data;
  },

  // Predecir exito en vacante
  predecirExito: async (vacanteId: string) => {
    const response = await api.get(`/ia/prediccion/${vacanteId}`);
    return response.data;
  },

  // Obtener feedback personalizado
  feedback: async (contexto: string = 'general') => {
    const response = await api.post('/ia/feedback', { contexto });
    return response.data;
  },

  // Simular carrera profesional
  simularCarrera: async () => {
    const response = await api.post('/ia/simular-carrera');
    return response.data;
  },
};

export default api;
