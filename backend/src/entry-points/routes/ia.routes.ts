// ============================================
// RUTAS: Inteligencia Artificial
// Endpoints para recomendaciones, predicciones,
// feedback y simulaciones de carrera
// ============================================

import { Router, Response } from 'express';
import { RecomendacionIAUseCase } from '../../application/use-cases/recomendacion-ia';
import { EstudianteRepositoryPG } from '../../infrastructure/database/postgres/estudiante.repository';
import { VacanteRepositoryPG } from '../../infrastructure/database/postgres/vacante.repository';
import { ServicioIAOpenAI } from '../../infrastructure/ai/servicio-ia';
import {
  PerfilIARepositoryMongo,
  RetroalimentacionRepositoryMongo,
  SimulacionRepositoryMongo,
  LogComportamientoRepositoryMongo
} from '../../infrastructure/database/mongodb/repositories';
import { autenticar, autorizarRoles, RequestAuthenticado } from '../middleware/auth.middleware';

const router = Router();

// Instanciar dependencias
const servicioIA = new ServicioIAOpenAI();
const recomendacionUC = new RecomendacionIAUseCase(
  new EstudianteRepositoryPG(),
  new VacanteRepositoryPG(),
  servicioIA,
  new PerfilIARepositoryMongo(),
  new RetroalimentacionRepositoryMongo(),
  new SimulacionRepositoryMongo(),
  new LogComportamientoRepositoryMongo()
);

// POST /api/ia/perfil - Generar perfil inteligente
router.post('/perfil',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const perfil = await recomendacionUC.generarPerfilInteligente(req.usuario!.usuarioId);
      res.json(perfil);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// GET /api/ia/perfil - Obtener perfil IA guardado
router.get('/perfil',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const perfil = await recomendacionUC.obtenerPerfilIA(req.usuario!.usuarioId);
      res.json(perfil || { mensaje: 'No hay perfil generado aun' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// GET /api/ia/recomendaciones - Obtener recomendaciones de empleo
router.get('/recomendaciones',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const recomendaciones = await recomendacionUC.obtenerRecomendaciones(req.usuario!.usuarioId);
      res.json(recomendaciones);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// GET /api/ia/prediccion/:vacanteId - Predecir exito en una vacante
router.get('/prediccion/:vacanteId',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const prediccion = await recomendacionUC.predecirExito(
        req.usuario!.usuarioId,
        req.params.vacanteId
      );
      res.json(prediccion);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// POST /api/ia/feedback - Obtener retroalimentacion personalizada
router.post('/feedback',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const { contexto } = req.body;
      const feedback = await recomendacionUC.obtenerFeedback(
        req.usuario!.usuarioId,
        contexto || 'general'
      );
      res.json(feedback);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// POST /api/ia/simular-carrera - Generar simulacion de carrera
router.post('/simular-carrera',
  autenticar,
  autorizarRoles('estudiante'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const simulacion = await recomendacionUC.simularCarrera(req.usuario!.usuarioId);
      res.json(simulacion);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

export default router;
