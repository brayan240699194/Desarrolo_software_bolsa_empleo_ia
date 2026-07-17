// ============================================
// PUERTO DE SALIDA: Repositorio de Usuarios
// Define las operaciones que debe implementar
// cualquier adaptador de persistencia de usuarios
// ============================================

import { Usuario, CrearUsuarioDTO, ActualizarUsuarioDTO } from '../entities/usuario.entity';

export interface IUsuarioRepository {
  // Buscar usuario por ID
  findById(id: string): Promise<Usuario | null>;

  // Buscar usuario por email (usado en login)
  findByEmail(email: string): Promise<Usuario | null>;

  // Crear nuevo usuario
  crear(datos: CrearUsuarioDTO): Promise<Usuario>;

  // Actualizar usuario existente
  actualizar(id: string, datos: ActualizarUsuarioDTO): Promise<Usuario>;

  // Listar todos los usuarios (con filtros opcionales)
  listar(filtros?: { rol?: string; activo?: boolean }): Promise<Usuario[]>;

  // Eliminar usuario (desactivar)
  eliminar(id: string): Promise<boolean>;

  // Actualizar ultimo acceso
  actualizarUltimoAcceso(id: string): Promise<void>;
}
