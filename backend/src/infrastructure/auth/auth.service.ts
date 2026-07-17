// ============================================
// ADAPTADOR: Servicio de Autenticacion (JWT + bcrypt)
// Implementa IAuthService para manejo de
// passwords hasheados y tokens JWT
// ============================================

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { IAuthService } from '../../domain/interfaces/auth.service';

export class AuthService implements IAuthService {

  // Hashear password con bcrypt (10 rounds de salt)
  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }

  // Comparar password ingresado con el hash guardado
  async compararPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }

  // Generar token JWT con ID del usuario y su rol
  generarToken(usuarioId: string, rol: string): string {
    return jwt.sign(
      { usuarioId, rol },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );
  }

  // Verificar y decodificar token JWT
  verificarToken(token: string): { usuarioId: string; rol: string } | null {
    try {
      const decodificado = jwt.verify(token, config.jwt.secret) as {
        usuarioId: string;
        rol: string;
      };
      return decodificado;
    } catch (error) {
      return null; // Token invalido o expirado
    }
  }
}
