// ============================================
// PUERTO DE SALIDA: Repositorio de Estudiantes
// Operaciones de persistencia para estudiantes
// ============================================

import { Estudiante, CrearEstudianteDTO, ActualizarEstudianteDTO } from '../entities/estudiante.entity';

export interface IEstudianteRepository {
  findById(id: string): Promise<Estudiante | null>;
  findByUsuarioId(usuarioId: string): Promise<Estudiante | null>;
  crear(datos: CrearEstudianteDTO): Promise<Estudiante>;
  actualizar(id: string, datos: ActualizarEstudianteDTO): Promise<Estudiante>;
  listar(filtros?: { carrera?: string; esEgresado?: boolean; ciudad?: string }): Promise<Estudiante[]>;
  eliminar(id: string): Promise<boolean>;
}
