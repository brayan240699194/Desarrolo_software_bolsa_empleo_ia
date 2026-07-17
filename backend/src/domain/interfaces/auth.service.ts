// ============================================
// PUERTO DE ENTRADA: Servicio de Autenticacion
// Define las operaciones de login, registro
// y manejo de tokens JWT
// ============================================

export interface IAuthService {
  // Hashear password antes de guardar
  hashPassword(password: string): Promise<string>;

  // Comparar password con hash
  compararPassword(password: string, hash: string): Promise<boolean>;

  // Generar token JWT
  generarToken(usuarioId: string, rol: string): string;

  // Verificar y decodificar token
  verificarToken(token: string): { usuarioId: string; rol: string } | null;
}
