// ============================================
// CASO DE USO: Gestion de Vacantes
// Crear, actualizar, buscar y listar vacantes
// ============================================

import { Vacante, CrearVacanteDTO } from '../../domain/entities/vacante.entity';
import { IVacanteRepository } from '../../domain/interfaces/vacante.repository';

export class GestionarVacantesUseCase {
  constructor(private readonly vacanteRepo: IVacanteRepository) {}

  // Empresa: crear nueva vacante
  async crearVacante(datos: CrearVacanteDTO): Promise<Vacante> {
    return await this.vacanteRepo.crear({
      ...datos,
      salarioVisible: datos.salarioVisible ?? true,
      vacantesDisponibles: datos.vacantesDisponibles ?? 1,
    });
  }

  // Empresa: actualizar vacante existente
  async actualizarVacante(vacanteId: string, empresaId: string, datos: Partial<Vacante>): Promise<Vacante> {
    const vacante = await this.vacanteRepo.findById(vacanteId);
    if (!vacante) {
      throw new Error('Vacante no encontrada');
    }
    // Verificar que la vacante pertenezca a la empresa
    if (vacante.empresaId !== empresaId) {
      throw new Error('No tienes permiso para editar esta vacante');
    }
    return await this.vacanteRepo.actualizar(vacanteId, datos);
  }

  // Empresa: cerrar vacante
  async cerrarVacante(vacanteId: string, empresaId: string): Promise<Vacante> {
    return await this.actualizarVacante(vacanteId, empresaId, { estado: 'cerrada' });
  }

  // Listar vacantes con filtros
  async listarVacantes(filtros?: {
    empresaId?: string;
    tipoContrato?: string;
    modalidad?: string;
    estado?: string;
    carrera?: string;
  }): Promise<Vacante[]> {
    return await this.vacanteRepo.listar(filtros);
  }

  // Buscar vacantes por texto libre
  async buscarVacantes(termino: string): Promise<Vacante[]> {
    return await this.vacanteRepo.buscar(termino);
  }

  // Obtener detalle de una vacante
  async obtenerVacante(vacanteId: string): Promise<Vacante | null> {
    return await this.vacanteRepo.findById(vacanteId);
  }
}
