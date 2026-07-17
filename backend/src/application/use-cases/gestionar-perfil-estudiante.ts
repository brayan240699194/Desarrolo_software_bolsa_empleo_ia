// ============================================
// CASO DE USO: Gestion de Perfil de Estudiante
// Crear, actualizar y consultar perfil completo
// ============================================

import { Estudiante, CrearEstudianteDTO, ActualizarEstudianteDTO } from '../../domain/entities/estudiante.entity';
import { IEstudianteRepository } from '../../domain/interfaces/estudiante.repository';

export class GestionarPerfilEstudianteUseCase {
  constructor(private readonly estudianteRepo: IEstudianteRepository) {}

  // Crear perfil de estudiante nuevo
  async crearPerfil(datos: CrearEstudianteDTO): Promise<Estudiante> {
    // Verificar que no tenga perfil ya creado
    const existente = await this.estudianteRepo.findByUsuarioId(datos.usuarioId);
    if (existente) {
      throw new Error('El estudiante ya tiene un perfil creado');
    }
    return await this.estudianteRepo.crear({
      ...datos,
      esEgresado: datos.esEgresado || false,
      anosExperiencia: datos.anosExperiencia || 0,
      pais: datos.pais || 'Ecuador',
    });
  }

  // Actualizar perfil existente
  async actualizarPerfil(usuarioId: string, datos: ActualizarEstudianteDTO): Promise<Estudiante> {
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    if (!estudiante) {
      throw new Error('Perfil de estudiante no encontrado');
    }
    return await this.estudianteRepo.actualizar(estudiante.id, datos);
  }

  // Obtener perfil por ID de usuario
  async obtenerPerfil(usuarioId: string): Promise<Estudiante | null> {
    return await this.estudianteRepo.findByUsuarioId(usuarioId);
  }

  // Listar estudiantes (para administradores)
  async listarEstudiantes(filtros?: {
    carrera?: string;
    esEgresado?: boolean;
    ciudad?: string;
  }): Promise<Estudiante[]> {
    return await this.estudianteRepo.listar(filtros);
  }
}
