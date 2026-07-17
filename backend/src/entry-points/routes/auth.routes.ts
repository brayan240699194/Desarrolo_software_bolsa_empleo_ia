// ============================================
// RUTAS: Autenticacion
// Endpoints para registro, login y perfil
// ============================================

import { Router, Request, Response } from 'express';
import { RegistrarUsuarioUseCase } from '../../application/use-cases/registrar-usuario';
import { LoginUsuarioUseCase } from '../../application/use-cases/login-usuario';
import { UsuarioRepositoryPG } from '../../infrastructure/database/postgres/usuario.repository';
import { AuthService } from '../../infrastructure/auth/auth.service';
import { autenticar, RequestAuthenticado } from '../middleware/auth.middleware';

const router = Router();

// Instanciar dependencias (en produccion usar inyeccion de dependencias)
const usuarioRepo = new UsuarioRepositoryPG();
const authService = new AuthService();
const registrarUC = new RegistrarUsuarioUseCase(usuarioRepo, authService);
const loginUC = new LoginUsuarioUseCase(usuarioRepo, authService);

// POST /api/auth/registro - Registrar nuevo usuario
router.post('/registro', async (req: Request, res: Response) => {
  try {
    const { email, password, rol, nombre, telefono } = req.body;

    // Validaciones basicas
    if (!email || !password || !rol || !nombre) {
      return res.status(400).json({ error: 'Faltan campos obligatorios: email, password, rol, nombre' });
    }

    const usuario = await registrarUC.ejecutar({ email, password, rol, nombre, telefono });
    res.status(201).json({ mensaje: 'Usuario registrado exitosamente', usuario });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/auth/login - Iniciar sesion
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y password son requeridos' });
    }

    const resultado = await loginUC.ejecutar(email, password);
    res.json(resultado);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
});

// GET /api/auth/perfil - Obtener perfil del usuario autenticado
router.get('/perfil', autenticar, async (req: RequestAuthenticado, res: Response) => {
  try {
    const usuario = await usuarioRepo.findById(req.usuario!.usuarioId);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // Retornar sin el password hash
    const { passwordHash, ...datosUsuario } = usuario;
    res.json(datosUsuario);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
