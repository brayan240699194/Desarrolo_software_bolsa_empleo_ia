// ============================================
// ENTIDAD: Entrevista
// Registro de entrevistas en el proceso
// de seleccion
// ============================================

export type TipoEntrevista = 'tecnica' | 'rrhh' | 'gerencial' | 'grupal' | 'virtual';
export type EstadoEntrevista = 'programada' | 'completada' | 'cancelada' | 'reprogramada';

export interface Entrevista {
  id: string;
  postulacionId: string;
  tipo?: TipoEntrevista;
  fechaHora: Date;
  duracionMinutos: number;
  ubicacion?: string;
  linkVirtual?: string;

  estado: EstadoEntrevista;
  evaluacionEmpresa?: string;
  calificacion?: number;
  retroalimentacion?: string;

  createdAt: Date;
  updatedAt: Date;
}

export interface CrearEntrevistaDTO {
  postulacionId: string;
  tipo?: TipoEntrevista;
  fechaHora: Date;
  duracionMinutos?: number;
  ubicacion?: string;
  linkVirtual?: string;
}
