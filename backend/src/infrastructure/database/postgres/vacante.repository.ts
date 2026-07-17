// ============================================
// ADAPTADOR: Repositorio de Vacantes (PostgreSQL)
// Operaciones CRUD para la tabla 'vacantes'
// ============================================

import { query } from './connection';
import { Vacante, CrearVacanteDTO } from '../../../domain/entities/vacante.entity';
import { IVacanteRepository } from '../../../domain/interfaces/vacante.repository';

const mapearVacante = (row: any): Vacante => ({
  id: row.id,
  empresaId: row.empresa_id,
  titulo: row.titulo,
  descripcion: row.descripcion,
  requisitos: row.requisitos,
  responsabilidades: row.responsabilidades,
  tipoContrato: row.tipo_contrato,
  modalidad: row.modalidad,
  ubicacion: row.ubicacion,
  salarioMin: row.salario_min,
  salarioMax: row.salario_max,
  salarioVisible: row.salario_visble,
  experienciaRequerida: row.experiencia_requerida,
  estudiosRequeridos: row.estudios_requeridos,
  carreraRequerida: row.carrera_requerida,
  estado: row.estado,
  fechaPublicacion: row.fecha_publicacion,
  fechaCierre: row.fecha_cierre,
  vacantesDisponibles: row.vacantes_disponibles,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export class VacanteRepositoryPG implements IVacanteRepository {

  async findById(id: string): Promise<Vacante | null> {
    const result = await query('SELECT * FROM vacantes WHERE id = $1', [id]);
    return result.rows[0] ? mapearVacante(result.rows[0]) : null;
  }

  async crear(datos: CrearVacanteDTO): Promise<Vacante> {
    const result = await query(
      `INSERT INTO vacantes (empresa_id, titulo, descripcion, requisitos, responsabilidades,
        tipo_contrato, modalidad, ubicacion, salario_min, salario_max, salario_visble,
        experiencia_requerida, estudios_requeridos, carrera_requerida, fecha_cierre, vacantes_disponibles)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
       RETURNING *`,
      [
        datos.empresaId, datos.titulo, datos.descripcion,
        datos.requisitos || null, datos.responsabilidades || null,
        datos.tipoContrato || null, datos.modalidad || null,
        datos.ubicacion || null, datos.salarioMin || null,
        datos.salarioMax || null, datos.salarioVisible ?? true,
        datos.experienciaRequerida || null, datos.estudiosRequeridos || null,
        datos.carreraRequerida || null, datos.fechaCierre || null,
        datos.vacantesDisponibles || 1,
      ]
    );
    return mapearVacante(result.rows[0]);
  }

  async actualizar(id: string, datos: Partial<Vacante>): Promise<Vacante> {
    const campos: string[] = [];
    const valores: any[] = [];
    let contador = 1;

    Object.entries(datos).forEach(([key, value]) => {
      if (value !== undefined && key !== 'id' && key !== 'createdAt' && key !== 'updatedAt') {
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
      `UPDATE vacantes SET ${campos.join(', ')} WHERE id = $${contador} RETURNING *`,
      valores
    );
    return mapearVacante(result.rows[0]);
  }

  async listar(filtros?: {
    empresaId?: string;
    tipoContrato?: string;
    modalidad?: string;
    estado?: string;
    carrera?: string;
  }): Promise<Vacante[]> {
    let sql = 'SELECT * FROM vacantes WHERE 1=1';
    const params: any[] = [];
    let contador = 1;

    if (filtros?.empresaId) {
      sql += ` AND empresa_id = $${contador++}`;
      params.push(filtros.empresaId);
    }
    if (filtros?.tipoContrato) {
      sql += ` AND tipo_contrato = $${contador++}`;
      params.push(filtros.tipoContrato);
    }
    if (filtros?.modalidad) {
      sql += ` AND modalidad = $${contador++}`;
      params.push(filtros.modalidad);
    }
    if (filtros?.estado) {
      sql += ` AND estado = $${contador++}`;
      params.push(filtros.estado);
    }
    if (filtros?.carrera) {
      sql += ` AND carrera_requerida ILIKE $${contador++}`;
      params.push(`%${filtros.carrera}%`);
    }

    sql += ' ORDER BY fecha_publicacion DESC';
    const result = await query(sql, params);
    return result.rows.map(mapearVacante);
  }

  async eliminar(id: string): Promise<boolean> {
    const result = await query('DELETE FROM vacantes WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }

  // Busqueda de texto libre en titulo y descripcion
  async buscar(termino: string): Promise<Vacante[]> {
    const result = await query(
      `SELECT * FROM vacantes
       WHERE estado = 'activa'
       AND (titulo ILIKE $1 OR descripcion ILIKE $1 OR ubicacion ILIKE $1)
       ORDER BY fecha_publicacion DESC`,
      [`%${termino}%`]
    );
    return result.rows.map(mapearVacante);
  }
}
