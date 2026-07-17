// ============================================
// ADAPTADOR: Repositorio de Postulaciones (PostgreSQL)
// Operaciones CRUD para la tabla 'postulaciones'
// ============================================

import { query } from './connection';
import { Postulacion, CrearPostulacionDTO, ActualizarPostulacionDTO } from '../../../domain/entities/postulacion.entity';
import { IPostulacionRepository } from '../../../domain/interfaces/postulacion.repository';

const mapearPostulacion = (row: any): Postulacion => ({
  id: row.id,
  estudianteId: row.estudiante_id,
  vacanteId: row.vacante_id,
  estado: row.estado,
  cartaPresentacion: row.carta_presentacion,
  cvUrl: row.cv_url,
  scoreCompatibilidad: row.score_compatibilidad,
  probabilidadExito: row.probabilidad_exito,
  fechaPostulacion: row.fecha_postulacion,
  fechaRespuesta: row.fecha_respuesta,
  notasEmpresa: row.notas_empresa,
});

export class PostulacionRepositoryPG implements IPostulacionRepository {

  async findById(id: string): Promise<Postulacion | null> {
    const result = await query('SELECT * FROM postulaciones WHERE id = $1', [id]);
    return result.rows[0] ? mapearPostulacion(result.rows[0]) : null;
  }

  async findByEstudianteYVacante(estudianteId: string, vacanteId: string): Promise<Postulacion | null> {
    const result = await query(
      'SELECT * FROM postulaciones WHERE estudiante_id = $1 AND vacante_id = $2',
      [estudianteId, vacanteId]
    );
    return result.rows[0] ? mapearPostulacion(result.rows[0]) : null;
  }

  async crear(datos: CrearPostulacionDTO): Promise<Postulacion> {
    const result = await query(
      `INSERT INTO postulaciones (estudiante_id, vacante_id, carta_presentacion, cv_url)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [datos.estudianteId, datos.vacanteId, datos.cartaPresentacion || null, datos.cvUrl || null]
    );
    return mapearPostulacion(result.rows[0]);
  }

  async actualizar(id: string, datos: ActualizarPostulacionDTO): Promise<Postulacion> {
    const campos: string[] = [];
    const valores: any[] = [];
    let contador = 1;

    if (datos.estado !== undefined) {
      campos.push(`estado = $${contador++}`);
      valores.push(datos.estado);
    }
    if (datos.notasEmpresa !== undefined) {
      campos.push(`notas_empresa = $${contador++}`);
      valores.push(datos.notasEmpresa);
    }

    if (campos.length === 0) {
      throw new Error('No hay campos para actualizar');
    }

    // Si el estado es seleccionado o rechazado, registrar fecha de respuesta
    if (datos.estado === 'seleccionado' || datos.estado === 'rechazado') {
      campos.push(`fecha_respuesta = CURRENT_TIMESTAMP`);
    }

    valores.push(id);
    const result = await query(
      `UPDATE postulaciones SET ${campos.join(', ')} WHERE id = $${contador} RETURNING *`,
      valores
    );
    return mapearPostulacion(result.rows[0]);
  }

  async listarPorEstudiante(estudianteId: string): Promise<Postulacion[]> {
    const result = await query(
      `SELECT p.*, v.titulo AS titulo_vacante, e.razon_social AS empresa_nombre
       FROM postulaciones p
       JOIN vacantes v ON p.vacante_id = v.id
       JOIN empresas e ON v.empresa_id = e.id
       WHERE p.estudiante_id = $1
       ORDER BY p.fecha_postulacion DESC`,
      [estudianteId]
    );
    return result.rows.map(mapearPostulacion);
  }

  async listarPorVacante(vacanteId: string): Promise<Postulacion[]> {
    const result = await query(
      `SELECT p.*, es.carrera, es.universidad, es.promedio
       FROM postulaciones p
       JOIN estudiantes es ON p.estudiante_id = es.id
       WHERE p.vacante_id = $1
       ORDER BY p.score_compatibilidad DESC NULLS LAST`,
      [vacanteId]
    );
    return result.rows.map(mapearPostulacion);
  }

  async contarPorEstado(empresaId: string): Promise<Record<string, number>> {
    const result = await query(
      `SELECT p.estado, COUNT(*) as cantidad
       FROM postulaciones p
       JOIN vacantes v ON p.vacante_id = v.id
       WHERE v.empresa_id = $1
       GROUP BY p.estado`,
      [empresaId]
    );

    const estadisticas: Record<string, number> = {};
    result.rows.forEach((row) => {
      estadisticas[row.estado] = parseInt(row.cantidad, 10);
    });
    return estadisticas;
  }
}
