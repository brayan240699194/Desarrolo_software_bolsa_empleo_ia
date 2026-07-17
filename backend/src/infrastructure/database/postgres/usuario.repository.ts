// ============================================
// ADAPTADOR: Repositorio de Usuarios (PostgreSQL)
// Implementa la interfaz IUsuarioRepository
// para operaciones con la tabla 'usuarios'
// ============================================

import { query } from './connection';
import { Usuario, CrearUsuarioDTO, ActualizarUsuarioDTO } from '../../../domain/entities/usuario.entity';
import { IUsuarioRepository } from '../../../domain/interfaces/usuario.repository';

// Mapear resultado de BD a entidad
const mapearUsuario = (row: any): Usuario => ({
  id: row.id,
  email: row.email,
  passwordHash: row.password_hash,
  rol: row.rol,
  nombre: row.nombre,
  telefono: row.telefono,
  avatarUrl: row.avatar_url,
  activo: row.activo,
  emailVerificado: row.email_verificado,
  ultimoAcceso: row.ultimo_acceso,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export class UsuarioRepositoryPG implements IUsuarioRepository {

  async findById(id: string): Promise<Usuario | null> {
    const result = await query('SELECT * FROM usuarios WHERE id = $1', [id]);
    return result.rows[0] ? mapearUsuario(result.rows[0]) : null;
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    const result = await query('SELECT * FROM usuarios WHERE email = $1', [email]);
    return result.rows[0] ? mapearUsuario(result.rows[0]) : null;
  }

  async crear(datos: CrearUsuarioDTO): Promise<Usuario> {
    const result = await query(
      `INSERT INTO usuarios (email, password_hash, rol, nombre, telefono)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [datos.email, datos.password, datos.rol, datos.nombre, datos.telefono || null]
    );
    return mapearUsuario(result.rows[0]);
  }

  async actualizar(id: string, datos: ActualizarUsuarioDTO): Promise<Usuario> {
    const campos: string[] = [];
    const valores: any[] = [];
    let contador = 1;

    if (datos.nombre !== undefined) {
      campos.push(`nombre = $${contador++}`);
      valores.push(datos.nombre);
    }
    if (datos.telefono !== undefined) {
      campos.push(`telefono = $${contador++}`);
      valores.push(datos.telefono);
    }
    if (datos.avatarUrl !== undefined) {
      campos.push(`avatar_url = $${contador++}`);
      valores.push(datos.avatarUrl);
    }

    valores.push(id);
    const result = await query(
      `UPDATE usuarios SET ${campos.join(', ')} WHERE id = $${contador} RETURNING *`,
      valores
    );
    return mapearUsuario(result.rows[0]);
  }

  async listar(filtros?: { rol?: string; activo?: boolean }): Promise<Usuario[]> {
    let sql = 'SELECT * FROM usuarios WHERE 1=1';
    const params: any[] = [];
    let contador = 1;

    if (filtros?.rol) {
      sql += ` AND rol = $${contador++}`;
      params.push(filtros.rol);
    }
    if (filtros?.activo !== undefined) {
      sql += ` AND activo = $${contador++}`;
      params.push(filtros.activo);
    }

    sql += ' ORDER BY created_at DESC';
    const result = await query(sql, params);
    return result.rows.map(mapearUsuario);
  }

  async eliminar(id: string): Promise<boolean> {
    const result = await query('UPDATE usuarios SET activo = false WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }

  async actualizarUltimoAcceso(id: string): Promise<void> {
    await query('UPDATE usuarios SET ultimo_acceso = CURRENT_TIMESTAMP WHERE id = $1', [id]);
  }
}
