// ============================================
// ENTIDAD: Usuario
// Representa a cualquier usuario del sistema
// (estudiante, empresa o administrador)
// ============================================

export type RolUsuario = 'estudiante' | 'empresa' | 'administrador';

export interface Usuario {
  id: string;
  email: string;
  passwordHash: string;
  rol: RolUsuario;
  nombre: string;
  telefono?: string;
  avatarUrl?: string;
  activo: boolean;
  emailVerificado: boolean;
  ultimoAcceso?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Datos para crear un nuevo usuario (sin id ni timestamps)
export interface CrearUsuarioDTO {
  email: string;
  password: string;
  rol: RolUsuario;
  nombre: string;
  telefono?: string;
}

// Datos para actualizar un usuario
export interface ActualizarUsuarioDTO {
  nombre?: string;
  telefono?: string;
  avatarUrl?: string;
}

// Respuesta de usuario sin datos sensibles
export interface UsuarioResponse {
  id: string;
  email: string;
  rol: RolUsuario;
  nombre: string;
  telefono?: string;
  avatarUrl?: string;
  activo: boolean;
}
