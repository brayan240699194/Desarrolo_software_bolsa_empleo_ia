// ============================================
// ENTIDAD: Habilidad
// Catalogo de habilidades tecnicas, blandas
// y herramientas del sistema
// ============================================

export type CategoriaHabilidad = 'tecnica' | 'blanda' | 'herramienta';
export type NivelHabilidad = 'basico' | 'intermedio' | 'avanzado' | 'experto';

export interface Habilidad {
  id: string;
  nombre: string;
  categoria: CategoriaHabilidad;
  descripcion?: string;
  activa: boolean;
}

export interface EstudianteHabilidad {
  id: string;
  estudianteId: string;
  habilidadId: string;
  nivel: NivelHabilidad;
  autoevaluacion?: number; // 1-5
}

export interface VacanteHabilidad {
  id: string;
  vacanteId: string;
  habilidadId: string;
  nivelRequerido: NivelHabilidad;
  obligatoria: boolean;
}
