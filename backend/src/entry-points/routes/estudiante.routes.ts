// ============================================
// RUTAS: Estudiantes
// Endpoints para gestion de perfiles academicos
// ============================================

import { Router, Response } from 'express';
import { GestionarPerfilEstudianteUseCase } from '../../application/use-cases/gestionar-perfil-estudiante';
import { EstudianteRepositoryPG } from '../../infrastructure/database/postgres/estudiante.repository';
import { autenticar, autorizarRoles, RequestAuthenticado } from '../middleware/auth.middleware';

const router = Router();
const estudianteRepo = new EstudianteRepositoryPG();
const gestionarPerfil = new GestionarPerfilEstudianteUseCase(estudianteRepo);

// POST /api/estudiantes/perfil - Crear perfil de estudiante
router.post('/perfil', autenticar, async (req: RequestAuthenticado, res: Response) => {
  try {
    const perfil = await gestionarPerfil.crearPerfil({
      usuarioId: req.usuario!.usuarioId,
      ...req.body,
    });
    res.status(201).json(perfil);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/estudiantes/perfil - Actualizar perfil
router.put('/perfil', autenticar, async (req: RequestAuthenticado, res: Response) => {
  try {
    const perfil = await gestionarPerfil.actualizarPerfil(req.usuario!.usuarioId, req.body);
    res.json(perfil);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/estudiantes/perfil - Obtener mi perfil
router.get('/perfil', autenticar, async (req: RequestAuthenticado, res: Response) => {
  try {
    const perfil = await gestionarPerfil.obtenerPerfil(req.usuario!.usuarioId);
    if (!perfil) {
      return res.status(404).json({ error: 'Perfil no encontrado' });
    }
    res.json(perfil);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/estudiantes/listar - Listar estudiantes (solo admin)
router.get('/listar',
  autenticar,
  autorizarRoles('administrador'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const { carrera, esEgresado, ciudad } = req.query;
      const estudiantes = await gestionarPerfil.listarEstudiantes({
        carrera: carrera as string,
        esEgresado: esEgresado === 'true' ? true : esEgresado === 'false' ? false : undefined,
        ciudad: ciudad as string,
      });
      res.json(estudiantes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

export default router;
