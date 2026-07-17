// ============================================
// RUTAS: Postulaciones
// Endpoints para gestionar postulaciones
// de estudiantes a vacantes
// ============================================

import { Router, Response } from 'express';
import { GestionarPostulacionesUseCase } from '../../application/use-cases/gestionar-postulaciones';
import { PostulacionRepositoryPG } from '../../infrastructure/database/postgres/postulacion.repository';
import { EstudianteRepositoryPG } from '../../infrastructure/database/postgres/estudiante.repository';
import { VacanteRepositoryPG } from '../../infrastructure/database/postgres/vacante.repository';
import { ServicioIAOpenAI } from '../../infrastructure/ai/servicio-ia';
import { autenticar, autorizarRoles, RequestAuthenticado } from '../middleware/auth.middleware';

const router = Router();

// Instanciar dependencias
const postulacionRepo = new PostulacionRepositoryPG();
const estudianteRepo = new EstudianteRepositoryPG();
const vacanteRepo = new VacanteRepositoryPG();
const servicioIA = new ServicioIAOpenAI();

const gestionarPostulaciones = new GestionarPostulacionesUseCase(
  postulacionRepo, estudianteRepo, vacanteRepo, servicioIA
);

// POST /api/postulaciones - Postularse a una vacante (solo estudiantes)
router.post('/',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const { vacanteId, cartaPresentacion, cvUrl } = req.body;

      if (!vacanteId) {
        return res.status(400).json({ error: 'vacanteId es requerido' });
      }

      // Obtener ID del estudiante desde su usuario
      const estudiante = await estudianteRepo.findByUsuarioId(req.usuario!.usuarioId);
      if (!estudiante) {
        return res.status(404).json({ error: 'Perfil de estudiante no encontrado' });
      }

      const postulacion = await gestionarPostulaciones.postularse({
        estudianteId: estudiante.id,
        vacanteId,
        cartaPresentacion,
        cvUrl,
      });

      res.status(201).json(postulacion);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
);

// GET /api/postulaciones/mis-postulaciones - Ver mis postulaciones
router.get('/mis-postulaciones',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const estudiante = await estudianteRepo.findByUsuarioId(req.usuario!.usuarioId);
      if (!estudiante) {
        return res.status(404).json({ error: 'Perfil no encontrado' });
      }
      const postulaciones = await gestionarPostulaciones.misPostulaciones(estudiante.id);
      res.json(postulaciones);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// GET /api/postulaciones/vacante/:vacanteId - Ver postulaciones de una vacante (empresa)
router.get('/vacante/:vacanteId',
  autenticar,
  autorizarRoles('empresa'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const postulaciones = await gestionarPostulaciones.postulacionesVacante(req.params.vacanteId);
      res.json(postulaciones);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// PUT /api/postulaciones/:id/estado - Actualizar estado (empresa)
router.put('/:id/estado',
  autenticar,
  autorizarRoles('empresa'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const { estado, notas } = req.body;
      const postulacion = await gestionarPostulaciones.actualizarEstado(
        req.params.id, estado, notas
      );
      res.json(postulacion);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
);

// PUT /api/postulaciones/:id/retirar - Retirar postulacion (estudiante)
router.put('/:id/retirar',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const estudiante = await estudianteRepo.findByUsuarioId(req.usuario!.usuarioId);
      if (!estudiante) {
        return res.status(404).json({ error: 'Perfil no encontrado' });
      }
      const postulacion = await gestionarPostulaciones.retirarPostulacion(
        req.params.id, estudiante.id
      );
      res.json(postulacion);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
);

export default router;
