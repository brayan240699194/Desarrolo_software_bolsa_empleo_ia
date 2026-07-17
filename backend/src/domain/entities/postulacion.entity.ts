// ============================================
// ENTIDAD: Postulacion
// Registro de postulaciones de estudiantes
// a vacantes laborales
// ============================================

export type EstadoPostulacion =
  | 'enviada'
  | 'en_revision'
  | 'preseleccionado'
  | 'entrevista'
  | 'seleccionado'
  | 'rechazado'
  | 'retirado';

export interface Postulacion {
  id: string;
  estudianteId: string;
  vacanteId: string;

  estado: EstadoPostulacion;
  cartaPresentacion?: string;
  cvUrl?: string;

  // Score generado por IA
  scoreCompatibilidad?: number;
  probabilidadExito?: string;

  fechaPostulacion: Date;
  fechaRespuesta?: Date;
  notasEmpresa?: string;
}

export interface CrearPostulacionDTO {
  estudianteId: string;
  vacanteId: string;
  cartaPresentacion?: string;
  cvUrl?: string;
}

export interface ActualizarPostulacionDTO {
  estado?: EstadoPostulacion;
  notasEmpresa?: string;
}
