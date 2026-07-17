// ============================================
// MIDDLEWARE: Autenticacion JWT
// Verifica que las peticiones tengan un token
// valido antes de acceder a rutas protegidas
// ============================================

import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../../infrastructure/auth/auth.service';

// Instancia del servicio de autenticacion
const authService = new AuthService();

// Extender la interfaz Request para incluir datos del usuario
export interface RequestAuthenticado extends Request {
  usuario?: {
    usuarioId: string;
    rol: string;
  };
}

// Middleware: Verificar que el token sea valido
export const autenticar = (req: RequestAuthenticado, res: Response, next: NextFunction) => {
  // Obtener el header de autorizacion
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token de autenticacion requerido' });
  }

  // Extraer el token (quitar "Bearer ")
  const token = authHeader.split(' ')[1];

  // Verificar el token
  const datos = authService.verificarToken(token);
  if (!datos) {
    return res.status(401).json({ error: 'Token invalido o expirado' });
  }

  // Guardar datos del usuario en la request para uso posterior
  req.usuario = datos;
  next();
};

// Middleware: Verificar que el usuario tenga un rol especifico
export const autorizarRoles = (...rolesPermitidos: string[]) => {
  return (req: RequestAuthenticado, res: Response, next: NextFunction) => {
    if (!req.usuario) {
      return res.status(401).json({ error: 'No autenticado' });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ error: 'No tienes permiso para acceder a este recurso' });
    }

    next();
  };
};
