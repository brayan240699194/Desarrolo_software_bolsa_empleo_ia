// ============================================
// ENTIDAD: Estudiante
// Informacion academica y profesional
// del estudiante o egresado
// ============================================

export interface Estudiante {
  id: string;
  usuarioId: string;
  numeroDocumento?: string;
  fechaNacimiento?: Date;
  genero?: string;
  direccion?: string;
  ciudad?: string;
  pais: string;

  // Informacion academica
  universidad?: string;
  facultad?: string;
  carrera?: string;
  semestreActual?: number;
  promedio?: number;
  fechaGraduacion?: Date;
  esEgresado: boolean;

  // Perfil profesional
  tituloProfesional?: string;
  resumenPerfil?: string;
  anosExperiencia: number;

  createdAt: Date;
  updatedAt: Date;
}

export interface CrearEstudianteDTO {
  usuarioId: string;
  numeroDocumento?: string;
  fechaNacimiento?: Date;
  genero?: string;
  direccion?: string;
  ciudad?: string;
  pais?: string;
  universidad?: string;
  facultad?: string;
  carrera?: string;
  semestreActual?: number;
  promedio?: number;
  fechaGraduacion?: Date;
  esEgresado?: boolean;
  tituloProfesional?: string;
  resumenPerfil?: string;
  anosExperiencia?: number;
}

export interface ActualizarEstudianteDTO {
  numeroDocumento?: string;
  fechaNacimiento?: Date;
  genero?: string;
  direccion?: string;
  ciudad?: string;
  pais?: string;
  universidad?: string;
  facultad?: string;
  carrera?: string;
  semestreActual?: number;
  promedio?: number;
  fechaGraduacion?: Date;
  esEgresado?: boolean;
  tituloProfesional?: string;
  resumenPerfil?: string;
  anosExperiencia?: number;
}
