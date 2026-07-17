// ============================================
// CASO DE USO: Registro de Usuario
// Permite registrar nuevos usuarios en el sistema
// con validacion de email unico y hash de password
// ============================================

import { CrearUsuarioDTO, UsuarioResponse } from '../../domain/entities/usuario.entity';
import { IUsuarioRepository } from '../../domain/interfaces/usuario.repository';
import { IAuthService } from '../../domain/interfaces/auth.service';

export class RegistrarUsuarioUseCase {
  // El caso de uso recibe las dependencias por inyeccion
  // (principio de inversion de dependencias)
  constructor(
    private readonly usuarioRepo: IUsuarioRepository,
    private readonly authService: IAuthService
  ) {}

  async ejecutar(datos: CrearUsuarioDTO): Promise<UsuarioResponse> {
    // 1. Verificar que el email no este registrado
    const usuarioExistente = await this.usuarioRepo.findByEmail(datos.email);
    if (usuarioExistente) {
      throw new Error('El correo electronico ya esta registrado');
    }

    // 2. Hashear la password antes de guardarla
    const passwordHash = await this.authService.hashPassword(datos.password);

    // 3. Crear el usuario con el password hasheado
    const usuario = await this.usuarioRepo.crear({
      ...datos,
      password: passwordHash,
    });

    // 4. Retornar los datos sin el password (por seguridad)
    return {
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
      nombre: usuario.nombre,
      telefono: usuario.telefono,
      avatarUrl: usuario.avatarUrl,
      activo: usuario.activo,
    };
  }
}
