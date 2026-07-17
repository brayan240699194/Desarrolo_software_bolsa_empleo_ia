// ============================================
// CASO DE USO: Login de Usuario
// Valida credenciales y genera token JWT
// ============================================

import { IUsuarioRepository } from '../../domain/interfaces/usuario.repository';
import { IAuthService } from '../../domain/interfaces/auth.service';

// Respuesta del login con token
export interface LoginResponse {
  token: string;
  usuario: {
    id: string;
    email: string;
    rol: string;
    nombre: string;
    avatarUrl?: string;
  };
}

export class LoginUsuarioUseCase {
  constructor(
    private readonly usuarioRepo: IUsuarioRepository,
    private readonly authService: IAuthService
  ) {}

  async ejecutar(email: string, password: string): Promise<LoginResponse> {
    // 1. Buscar usuario por email
    const usuario = await this.usuarioRepo.findByEmail(email);
    if (!usuario) {
      throw new Error('Credenciales invalidas');
    }

    // 2. Verificar que este activo
    if (!usuario.activo) {
      throw new Error('La cuenta esta desactivada');
    }

    // 3. Comparar password con el hash guardado
    const passwordValido = await this.authService.compararPassword(password, usuario.passwordHash);
    if (!passwordValido) {
      throw new Error('Credenciales invalidas');
    }

    // 4. Generar token JWT
    const token = this.authService.generarToken(usuario.id, usuario.rol);

    // 5. Actualizar ultimo acceso
    await this.usuarioRepo.actualizarUltimoAcceso(usuario.id);

    // 6. Retornar token y datos del usuario
    return {
      token,
      usuario: {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol,
        nombre: usuario.nombre,
        avatarUrl: usuario.avatarUrl,
      },
    };
  }
}
