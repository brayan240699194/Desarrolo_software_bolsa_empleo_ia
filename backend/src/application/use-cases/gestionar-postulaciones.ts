// ============================================
// CASO DE USO: Postulaciones
// Permite a los estudiantes postularse a vacantes
// y dar seguimiento al estado de sus postulaciones
// ============================================

import { Postulacion, CrearPostulacionDTO, EstadoPostulacion } from '../../domain/entities/postulacion.entity';
import { IPostulacionRepository } from '../../domain/interfaces/postulacion.repository';
import { IServicioIA } from '../../domain/interfaces/servicio-ia';
import { IEstudianteRepository } from '../../domain/interfaces/estudiante.repository';
import { IVacanteRepository } from '../../domain/interfaces/vacante.repository';

export class GestionarPostulacionesUseCase {
  constructor(
    private readonly postulacionRepo: IPostulacionRepository,
    private readonly estudianteRepo: IEstudianteRepository,
    private readonly vacanteRepo: IVacanteRepository,
    private readonly servicioIA: IServicioIA
  ) {}

  // Estudiante: postularse a una vacante
  async postularse(datos: CrearPostulacionDTO): Promise<Postulacion> {
    // 1. Verificar que no exista una postulacion previa
    const existente = await this.postulacionRepo.findByEstudianteYVacante(
      datos.estudianteId,
      datos.vacanteId
    );
    if (existente) {
      throw new Error('Ya te has postulado a esta vacante');
    }

    // 2. Obtener datos del estudiante y la vacante
    const estudiante = await this.estudianteRepo.findById(datos.estudianteId);
    const vacante = await this.vacanteRepo.findById(datos.vacanteId);
    if (!estudiante || !vacante) {
      throw new Error('Estudiante o vacante no encontrado');
    }

    // 3. Calcular compatibilidad con IA
    const score = await this.servicioIA.calcularCompatibilidad(estudiante, vacante);

    // 4. Predecir probabilidad de exito
    const prediccion = await this.servicioIA.predecirExito(estudiante, vacante);

    // 5. Crear la postulacion con scores
    const postulacion = await this.postulacionRepo.crear({
      ...datos,
    });

    // 6. Actualizar con los scores de IA
    await this.postulacionRepo.actualizar(postulacion.id, {
      scoreCompatibilidad: score,
      probabilidadExito: prediccion.probabilidad >= 70 ? 'alta' : prediccion.probabilidad >= 40 ? 'media' : 'baja',
    });

    return {
      ...postulacion,
      scoreCompatibilidad: score,
      probabilidadExito: prediccion.probabilidad >= 70 ? 'alta' : prediccion.probabilidad >= 40 ? 'media' : 'baja',
    };
  }

  // Empresa: actualizar estado de postulacion
  async actualizarEstado(postulacionId: string, estado: EstadoPostulacion, notas?: string): Promise<Postulacion> {
    const postulacion = await this.postulacionRepo.findById(postulacionId);
    if (!postulacion) {
      throw new Error('Postulacion no encontrada');
    }
    return await this.postulacionRepo.actualizar(postulacionId, {
      estado,
      notasEmpresa: notas,
    });
  }

  // Estudiante: ver sus postulaciones
  async misPostulaciones(estudianteId: string): Promise<Postulacion[]> {
    return await this.postulacionRepo.listarPorEstudiante(estudianteId);
  }

  // Empresa: ver postulaciones de una vacante
  async postulacionesVacante(vacanteId: string): Promise<Postulacion[]> {
    return await this.postulacionRepo.listarPorVacante(vacanteId);
  }

  // Estudiante: retirar postulacion
  async retirarPostulacion(postulacionId: string, estudianteId: string): Promise<Postulacion> {
    const postulacion = await this.postulacionRepo.findById(postulacionId);
    if (!postulacion) {
      throw new Error('Postulacion no encontrada');
    }
    if (postulacion.estudianteId !== estudianteId) {
      throw new Error('No tienes permiso para retirar esta postulacion');
    }
    return await this.postulacionRepo.actualizar(postulacionId, { estado: 'retirado' });
  }

  // Dashboard: estadisticas de postulaciones
  async estadisticas(empresaId?: string): Promise<any> {
    if (empresaId) {
      return await this.postulacionRepo.contarPorEstado(empresaId);
    }
    return null;
  }
}
