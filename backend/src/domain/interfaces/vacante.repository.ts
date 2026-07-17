// ============================================
// PUERTO DE SALIDA: Repositorio de Vacantes
// Operaciones de persistencia para vacantes
// ============================================

import { Vacante, CrearVacanteDTO } from '../entities/vacante.entity';

export interface IVacanteRepository {
  findById(id: string): Promise<Vacante | null>;
  crear(datos: CrearVacanteDTO): Promise<Vacante>;
  actualizar(id: string, datos: Partial<Vacante>): Promise<Vacante>;
  listar(filtros?: {
    empresaId?: string;
    tipoContrato?: string;
    modalidad?: string;
    estado?: string;
    carrera?: string;
  }): Promise<Vacante[]>;
  eliminar(id: string): Promise<boolean>;
  buscar(termino: string): Promise<Vacante[]>;
}
