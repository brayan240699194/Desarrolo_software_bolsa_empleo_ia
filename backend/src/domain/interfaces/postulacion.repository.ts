// ============================================
// PUERTO DE SALIDA: Repositorio de Postulaciones
// Operaciones de persistencia para postulaciones
// ============================================

import { Postulacion, CrearPostulacionDTO, ActualizarPostulacionDTO } from '../entities/postulacion.entity';

export interface IPostulacionRepository {
  findById(id: string): Promise<Postulacion | null>;
  findByEstudianteYVacante(estudianteId: string, vacanteId: string): Promise<Postulacion | null>;
  crear(datos: CrearPostulacionDTO): Promise<Postulacion>;
  actualizar(id: string, datos: ActualizarPostulacionDTO): Promise<Postulacion>;
  listarPorEstudiante(estudianteId: string): Promise<Postulacion[]>;
  listarPorVacante(vacanteId: string): Promise<Postulacion[]>;
  contarPorEstado(empresaId: string): Promise<Record<string, number>>;
}
