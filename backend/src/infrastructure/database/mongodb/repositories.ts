// ============================================
// ADAPTADOR: Repositorios MongoDB
// Implementa las interfaces de repositorios
// NoSQL para perfiles IA, predicciones,
// simulaciones, retroalimentacion y logs
// ============================================

import {
  PerfilIA,
  Prediccion,
  Simulacion,
  Retroalimentacion,
  LogComportamiento
} from './connection';
import {
  IPerfilIARepository,
  IPrediccionRepository,
  ISimulacionRepository,
  IRetroalimentacionRepository,
  ILogComportamientoRepository
} from '../../../domain/interfaces/mongodb.repositories';
import { PerfilIA as PerfilIATipo, PrediccionExito, SimulacionCarrera, FeedbackIA } from '../../../domain/interfaces/servicio-ia';

// ============================================
// REPOSITORIO: Perfiles IA
// ============================================
export class PerfilIARepositoryMongo implements IPerfilIARepository {

  async findByEstudianteId(estudianteId: string): Promise<any | null> {
    return await PerfilIA.findOne({ estudiante_id: estudianteId });
  }

  async crear(estudianteId: string, perfil: PerfilIATipo): Promise<any> {
    const nuevoPerfil = new PerfilIA({
      estudiante_id: estudianteId,
      tipo_perfil: perfil.tipoPerfil,
      fortalezas: perfil.fortalezas,
      debilidades: perfil.debilidades,
      habilidades_ia: perfil.habilidades.map(h => ({
        nombre: h.nombre,
        nivel_actual: h.nivelActual,
        nivel_recomendado: h.nivelRecomendado,
      })),
      score_empleabilidad: perfil.scoreEmpleabilidad,
      tendencia: perfil.tendencia,
    });
    return await nuevoPerfil.save();
  }

  async actualizar(estudianteId: string, perfil: Partial<PerfilIATipo>): Promise<any> {
    return await PerfilIA.findOneAndUpdate(
      { estudiante_id: estudianteId },
      { ...perfil, updated_at: new Date() },
      { new: true }
    );
  }
}

// ============================================
// REPOSITORIO: Predicciones de Empleo
// ============================================
export class PrediccionRepositoryMongo implements IPrediccionRepository {

  async findByEstudianteYVacante(estudianteId: string, vacanteId: string): Promise<any | null> {
    return await Prediccion.findOne({ estudiante_id: estudianteId, vacante_id: vacanteId });
  }

  async crear(estudianteId: string, vacanteId: string, prediccion: PrediccionExito): Promise<any> {
    const nuevaPrediccion = new Prediccion({
      estudiante_id: estudianteId,
      vacante_id: vacanteId,
      probabilidad: prediccion.probabilidad,
      nivel_confianza: prediccion.nivelConfianza,
      factores_positivos: prediccion.factoresPositivos,
      factores_riesgo: prediccion.factoresRiesgo,
      sugerencias_mejora: prediccion.sugerenciasMejora,
    });
    return await nuevaPrediccion.save();
  }

  async findByEstudiante(estudianteId: string): Promise<any[]> {
    return await Prediccion.find({ estudiante_id: estudianteId })
      .sort({ probabilidad: -1 });
  }
}

// ============================================
// REPOSITORIO: Simulaciones de Carrera
// ============================================
export class SimulacionRepositoryMongo implements ISimulacionRepository {

  async findByEstudianteId(estudianteId: string): Promise<any | null> {
    return await Simulacion.findOne({ estudiante_id: estudianteId });
  }

  async crear(estudianteId: string, carreras: SimulacionCarrera[]): Promise<any> {
    const nuevaSimulacion = new Simulacion({
      estudiante_id: estudianteId,
      carreras_sugeridas: carreras.map(c => ({
        titulo_carrera: c.tituloCarrera,
        rol_sugerido: c.rolSugerido,
        salario_estimado_inicial: c.salarioEstimadoInicial,
        salario_estimado_5_anos: c.salarioEstimado5Anos,
        salario_estimado_10_anos: c.salarioEstimado10Anos,
        habilidades_necesarias: c.habilidadesNecesarias,
        tiempo_estimado_llegada: c.tiempoEstimadoLlegada,
        probabilidad_exito: c.probabilidadExito,
      })),
    });
    return await nuevaSimulacion.save();
  }

  async actualizar(estudianteId: string, carreras: SimulacionCarrera[]): Promise<any> {
    return await Simulacion.findOneAndUpdate(
      { estudiante_id: estudianteId },
      { carreras_sugeridas: carreras },
      { new: true }
    );
  }
}

// ============================================
// REPOSITORIO: Retroalimentacion IA
// ============================================
export class RetroalimentacionRepositoryMongo implements IRetroalimentacionRepository {

  async findByEstudianteId(estudianteId: string): Promise<any[]> {
    return await Retroalimentacion.find({ estudiante_id: estudianteId })
      .sort({ created_at: -1 });
  }

  async crear(estudianteId: string, feedback: FeedbackIA): Promise<any> {
    const nuevaRetroalimentacion = new Retroalimentacion({
      estudiante_id: estudianteId,
      tipo: feedback.tipo,
      titulo: feedback.titulo,
      mensaje: feedback.mensaje,
      impacto_estimado: feedback.impactoEstimado,
      acciones_recomendadas: feedback.accionesRecomendadas.map(a => ({
        accion: a.accion,
        prioridad: a.prioridad,
        tiempo_estimado: a.tiempoEstimado,
      })),
    });
    return await nuevaRetroalimentacion.save();
  }

  async marcarLeido(id: string): Promise<void> {
    await Retroalimentacion.findByIdAndUpdate(id, { leido: true });
  }
}

// ============================================
// REPOSITORIO: Logs de Comportamiento
// ============================================
export class LogComportamientoRepositoryMongo implements ILogComportamientoRepository {

  async registrar(usuarioId: string, accion: string, datos: any): Promise<void> {
    const nuevoLog = new LogComportamiento({
      usuario_id: usuarioId,
      accion,
      entidad_tipo: datos.tipo || null,
      entidad_id: datos.entidadId || null,
      metadata: datos,
    });
    await nuevoLog.save();
  }

  async buscarPorUsuario(usuarioId: string, limite: number = 50): Promise<any[]> {
    return await LogComportamiento.find({ usuario_id: usuarioId })
      .sort({ created_at: -1 })
      .limit(limite);
  }

  async contarPorAccion(): Promise<Record<string, number>> {
    const resultados = await LogComportamiento.aggregate([
      { $group: { _id: '$accion', cantidad: { $sum: 1 } } },
      { $sort: { cantidad: -1 } },
    ]);

    const conteo: Record<string, number> = {};
    resultados.forEach((r) => {
      conteo[r._id] = r.cantidad;
    });
    return conteo;
  }
}
