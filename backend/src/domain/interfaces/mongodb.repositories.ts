// ============================================
// PUERTO DE ENTRADA: Repositorios MongoDB
// Operaciones para las colecciones NoSQL
// de datos inteligentes generados por IA
// ============================================

import { PerfilIA, PrediccionExito, SimulacionCarrera, FeedbackIA } from './servicio-ia';

// Interfaz para el repositorio de perfiles IA en MongoDB
export interface IPerfilIARepository {
  findByEstudianteId(estudianteId: string): Promise<any | null>;
  crear(estudianteId: string, perfil: PerfilIA): Promise<any>;
  actualizar(estudianteId: string, perfil: Partial<PerfilIA>): Promise<any>;
}

// Interfaz para el repositorio de predicciones en MongoDB
export interface IPrediccionRepository {
  findByEstudianteYVacante(estudianteId: string, vacanteId: string): Promise<any | null>;
  crear(estudianteId: string, vacanteId: string, prediccion: PrediccionExito): Promise<any>;
  findByEstudiante(estudianteId: string): Promise<any[]>;
}

// Interfaz para el repositorio de simulaciones en MongoDB
export interface ISimulacionRepository {
  findByEstudianteId(estudianteId: string): Promise<any | null>;
  crear(estudianteId: string, carreras: SimulacionCarrera[]): Promise<any>;
  actualizar(estudianteId: string, carreras: SimulacionCarrera[]): Promise<any>;
}

// Interfaz para el repositorio de retroalimentacion en MongoDB
export interface IRetroalimentacionRepository {
  findByEstudianteId(estudianteId: string): Promise<any[]>;
  crear(estudianteId: string, feedback: FeedbackIA): Promise<any>;
  marcarLeido(id: string): Promise<void>;
}

// Interfaz para el repositorio de logs de comportamiento
export interface ILogComportamientoRepository {
  registrar(usuarioId: string, accion: string, datos: any): Promise<void>;
  buscarPorUsuario(usuarioId: string, limite?: number): Promise<any[]>;
  contarPorAccion(): Promise<Record<string, number>>;
}
