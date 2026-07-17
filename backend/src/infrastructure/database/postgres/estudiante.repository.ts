// ============================================
// ADAPTADOR: Repositorio de Estudiantes (PostgreSQL)
// Implementa operaciones CRUD para la tabla
// 'estudiantes' y relaciones
// ============================================

import { query } from './connection';
import { Estudiante, CrearEstudianteDTO, ActualizarEstudianteDTO } from '../../../domain/entities/estudiante.entity';
import { IEstudianteRepository } from '../../../domain/interfaces/estudiante.repository';

const mapearEstudiante = (row: any): Estudiante => ({
  id: row.id,
  usuarioId: row.usuario_id,
  numeroDocumento: row.numero_documento,
  fechaNacimiento: row.fecha_nacimiento,
  genero: row.genero,
  direccion: row.direccion,
  ciudad: row.ciudad,
  pais: row.pais,
  universidad: row.universidad,
  facultad: row.facultad,
  carrera: row.carrera,
  semestreActual: row.semestre_actual,
  promedio: row.promedio,
  fechaGraduacion: row.fecha_graduacion,
  esEgresado: row.es_egresado,
  tituloProfesional: row.titulo_profesional,
  resumenPerfil: row.resumen_perfil,
  anosExperiencia: row.anos_experiencia,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export class EstudianteRepositoryPG implements IEstudianteRepository {

  async findById(id: string): Promise<Estudiante | null> {
    const result = await query('SELECT * FROM estudiantes WHERE id = $1', [id]);
    return result.rows[0] ? mapearEstudiante(result.rows[0]) : null;
  }

  async findByUsuarioId(usuarioId: string): Promise<Estudiante | null> {
    const result = await query('SELECT * FROM estudiantes WHERE usuario_id = $1', [usuarioId]);
    return result.rows[0] ? mapearEstudiante(result.rows[0]) : null;
  }

  async crear(datos: CrearEstudianteDTO): Promise<Estudiante> {
    const result = await query(
      `INSERT INTO estudiantes (usuario_id, numero_documento, fecha_nacimiento, genero, direccion,
        ciudad, pais, universidad, facultad, carrera, semestre_actual, promedio,
        fecha_graduacion, es_egresado, titulo_profesional, resumen_perfil, anos_experiencia)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
       RETURNING *`,
      [
        datos.usuarioId, datos.numeroDocumento || null, datos.fechaNacimiento || null,
        datos.genero || null, datos.direccion || null, datos.ciudad || null,
        datos.pais || 'Ecuador', datos.universidad || null, datos.facultad || null,
        datos.carrera || null, datos.semestreActual || null, datos.promedio || null,
        datos.fechaGraduacion || null, datos.esEgresado || false,
        datos.tituloProfesional || null, datos.resumenPerfil || null,
        datos.anosExperiencia || 0,
      ]
    );
    return mapearEstudiante(result.rows[0]);
  }

  async actualizar(id: string, datos: ActualizarEstudianteDTO): Promise<Estudiante> {
    const campos: string[] = [];
    const valores: any[] = [];
    let contador = 1;

    // Construir query dinamicamente segun campos enviados
    Object.entries(datos).forEach(([key, value]) => {
      if (value !== undefined) {
        // Convertir camelCase a snake_case para PostgreSQL
        const columna = key.replace(/([A-Z])/g, '_$1').toLowerCase();
        campos.push(`${columna} = $${contador++}`);
        valores.push(value);
      }
    });

    if (campos.length === 0) {
      throw new Error('No hay campos para actualizar');
    }

    valores.push(id);
    const result = await query(
      `UPDATE estudiantes SET ${campos.join(', ')} WHERE id = $${contador} RETURNING *`,
      valores
    );
    return mapearEstudiante(result.rows[0]);
  }

  async listar(filtros?: { carrera?: string; esEgresado?: boolean; ciudad?: string }): Promise<Estudiante[]> {
    let sql = 'SELECT * FROM estudiantes WHERE 1=1';
    const params: any[] = [];
    let contador = 1;

    if (filtros?.carrera) {
      sql += ` AND carrera ILIKE $${contador++}`;
      params.push(`%${filtros.carrera}%`);
    }
    if (filtros?.esEgresado !== undefined) {
      sql += ` AND es_egresado = $${contador++}`;
      params.push(filtros.esEgresado);
    }
    if (filtros?.ciudad) {
      sql += ` AND ciudad ILIKE $${contador++}`;
      params.push(`%${filtros.ciudad}%`);
    }

    sql += ' ORDER BY created_at DESC';
    const result = await query(sql, params);
    return result.rows.map(mapearEstudiante);
  }

  async eliminar(id: string): Promise<boolean> {
    const result = await query('DELETE FROM estudiantes WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
