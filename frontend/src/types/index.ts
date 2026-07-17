// ============================================
// TIPOS: Definiciones de tipos TypeScript
// Para la comunicacion con el backend
// ============================================

// Tipos de usuario
export type RolUsuario = 'estudiante' | 'empresa' | 'administrador';

export interface Usuario {
  id: string;
  email: string;
  rol: RolUsuario;
  nombre: string;
  telefono?: string;
  avatarUrl?: string;
  activo: boolean;
}

// Tipos de estudiante
export interface Estudiante {
  id: string;
  usuarioId: string;
  universidad?: string;
  facultad?: string;
  carrera?: string;
  semestreActual?: number;
  promedio?: number;
  esEgresado: boolean;
  anosExperiencia: number;
  resumenPerfil?: string;
}

// Tipos de empresa
export interface Empresa {
  id: string;
  usuarioId: string;
  razonSocial: string;
  sectorIndustrial?: string;
  tamanoEmpresa?: string;
  descripcion?: string;
  verificada: boolean;
}

// Tipos de vacante
export type TipoContrato = 'tiempo_completo' | 'medio_tiempo' | 'pasantia' | 'freelance' | 'temporal';
export type Modalidad = 'presencial' | 'remoto' | 'hibrido';
export type EstadoVacante = 'activa' | 'cerrada' | 'pausada' | 'expirada';

export interface Vacante {
  id: string;
  empresaId: string;
  titulo: string;
  descripcion: string;
  requisitos?: string;
  tipoContrato?: TipoContrato;
  modalidad?: Modalidad;
  ubicacion?: string;
  salarioMin?: number;
  salarioMax?: number;
  salarioVisible: boolean;
  experienciaRequerida?: string;
  carreraRequerida?: string;
  estado: EstadoVacante;
  fechaPublicacion: string;
  vacantesDisponibles: number;
}

// Tipos de postulacion
export type EstadoPostulacion =
  | 'enviada' | 'en_revision' | 'preseleccionado'
  | 'entrevista' | 'seleccionado' | 'rechazado' | 'retirado';

export interface Postulacion {
  id: string;
  estudianteId: string;
  vacanteId: string;
  estado: EstadoPostulacion;
  scoreCompatibilidad?: number;
  probabilidadExito?: string;
  fechaPostulacion: string;
}

// Tipos de IA
export interface RecomendacionEmpleo {
  vacanteId: string;
  tituloVacante: string;
  empresa: string;
  compatibilidad: number;
  probabilidadExito: string;
  razones: string[];
}

export interface PerfilIA {
  tipoPerfil: string;
  fortalezas: string[];
  debilidades: string[];
  habilidades: {
    nombre: string;
    nivelActual: string;
    nivelRecomendado: string;
  }[];
  scoreEmpleabilidad: number;
  tendencia: string;
}

export interface PrediccionExito {
  probabilidad: number;
  nivelConfianza: string;
  factoresPositivos: string[];
  factoresRiesgo: string[];
  sugerenciasMejora: string[];
}

export interface FeedbackIA {
  tipo: string;
  titulo: string;
  mensaje: string;
  impactoEstimado: string;
  accionesRecomendadas: {
    accion: string;
    prioridad: string;
    tiempoEstimado: string;
  }[];
}

export interface SimulacionCarrera {
  tituloCarrera: string;
  rolSugerido: string;
  salarioEstimadoInicial: number;
  salarioEstimado5Anos: number;
  salarioEstimado10Anos: number;
  habilidadesNecesarias: string[];
  tiempoEstimadoLlegada: string;
  probabilidadExito: number;
}

// Tipo para respuesta de login
export interface LoginResponse {
  token: string;
  usuario: Usuario;
}
