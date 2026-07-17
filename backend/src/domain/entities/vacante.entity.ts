// ============================================
// ENTIDAD: Vacante
// Oferta laboral publicada por una empresa
// ============================================

export type TipoContrato = 'tiempo_completo' | 'medio_tiempo' | 'pasantia' | 'freelance' | 'temporal';
export type Modalidad = 'presencial' | 'remoto' | 'hibrido';
export type NivelExperiencia = 'sin_experiencia' | 'junior' | 'mid' | 'senior' | 'lead';
export type EstadoVacante = 'activa' | 'cerrada' | 'pausada' | 'expirada';

export interface Vacante {
  id: string;
  empresaId: string;
  titulo: string;
  descripcion: string;
  requisitos?: string;
  responsabilidades?: string;

  tipoContrato?: TipoContrato;
  modalidad?: Modalidad;
  ubicacion?: string;

  salarioMin?: number;
  salarioMax?: number;
  salarioVisible: boolean;

  experienciaRequerida?: NivelExperiencia;
  estudiosRequeridos?: string;
  carreraRequerida?: string;

  estado: EstadoVacante;
  fechaPublicacion: Date;
  fechaCierre?: Date;
  vacantesDisponibles: number;

  createdAt: Date;
  updatedAt: Date;
}

export interface CrearVacanteDTO {
  empresaId: string;
  titulo: string;
  descripcion: string;
  requisitos?: string;
  responsabilidades?: string;
  tipoContrato?: TipoContrato;
  modalidad?: Modalidad;
  ubicacion?: string;
  salarioMin?: number;
  salarioMax?: number;
  salarioVisible?: boolean;
  experienciaRequerida?: NivelExperiencia;
  estudiosRequeridos?: string;
  carreraRequerida?: string;
  fechaCierre?: Date;
  vacantesDisponibles?: number;
}
