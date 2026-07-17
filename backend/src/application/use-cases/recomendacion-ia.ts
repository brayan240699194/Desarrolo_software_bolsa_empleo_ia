// ============================================
// CASO DE USO: Motor de Recomendacion IA
// Genera recomendaciones personalizadas de empleo
// y retroalimentacion para el estudiante
// ============================================

import { IEstudianteRepository } from '../../domain/interfaces/estudiante.repository';
import { IVacanteRepository } from '../../domain/interfaces/vacante.repository';
import {
  IServicioIA,
  RecomendacionEmpleo,
  PerfilIA,
  FeedbackIA,
  SimulacionCarrera,
  PrediccionExito
} from '../../domain/interfaces/servicio-ia';
import {
  IPerfilIARepository,
  IRetroalimentacionRepository,
  ISimulacionRepository,
  ILogComportamientoRepository
} from '../../domain/interfaces/mongodb.repositories';

export class RecomendacionIAUseCase {
  constructor(
    private readonly estudianteRepo: IEstudianteRepository,
    private readonly vacanteRepo: IVacanteRepository,
    private readonly servicioIA: IServicioIA,
    private readonly perfilIARepo: IPerfilIARepository,
    private readonly retroalimentacionRepo: IRetroalimentacionRepository,
    private readonly simulacionRepo: ISimulacionRepository,
    private readonly logRepo: ILogComportamientoRepository
  ) {}

  // Generar perfil inteligente del estudiante
  async generarPerfilInteligente(usuarioId: string): Promise<PerfilIA> {
    // 1. Obtener datos del estudiante
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    // 2. Generar perfil con IA
    const perfil = await this.servicioIA.generarPerfilInteligente(estudiante);

    // 3. Guardar en MongoDB
    await this.perfilIARepo.crear(estudiante.id, perfil);

    // 4. Registrar comportamiento
    await this.logRepo.registrar(usuarioId, 'perfil_modificado', {
      tipo: 'generacion_perfil_ia'
    });

    return perfil;
  }

  // Obtener recomendaciones de empleo personalizadas
  async obtenerRecomendaciones(usuarioId: string): Promise<RecomendacionEmpleo[]> {
    // 1. Obtener estudiante
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    // 2. Obtener vacantes activas
    const vacantes = await this.vacanteRepo.listar({ estado: 'activa' });

    // 3. Generar recomendaciones con IA
    const recomendaciones = await this.servicioIA.recomendarEmpleos(estudiante.id, vacantes);

    // 4. Registrar comportamiento
    await this.logRepo.registrar(usuarioId, 'busqueda', {
      tipo: 'recomendaciones_ia',
      cantidadResultados: recomendaciones.length
    });

    return recomendaciones;
  }

  // Predecir exito en una vacante especifica
  async predecirExito(usuarioId: string, vacanteId: string): Promise<PrediccionExito> {
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    const vacante = await this.vacanteRepo.findById(vacanteId);

    if (!estudiante || !vacante) {
      throw new Error('Estudiante o vacante no encontrado');
    }

    const prediccion = await this.servicioIA.predecirExito(estudiante, vacante);
    return prediccion;
  }

  // Obtener retroalimentacion personalizada
  async obtenerFeedback(usuarioId: string, contexto: string): Promise<FeedbackIA> {
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    const feedback = await this.servicioIA.generarFeedback(estudiante, contexto);

    // Guardar en MongoDB
    await this.retroalimentacionRepo.crear(estudiante.id, feedback);

    return feedback;
  }

  // Generar simulacion de carrera profesional
  async simularCarrera(usuarioId: string): Promise<SimulacionCarrera[]> {
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    const simulacion = await this.servicioIA.simularCarrera(estudiante);

    // Guardar en MongoDB
    await this.simulacionRepo.crear(estudiante.id, simulacion);

    return simulacion;
  }

  // Obtener perfil IA guardado
  async obtenerPerfilIA(usuarioId: string): Promise<any> {
    const estudiante = await this.estudianteRepo.findByUsuarioId(usuarioId);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }
    return await this.perfilIARepo.findByEstudianteId(estudiante.id);
  }
}
