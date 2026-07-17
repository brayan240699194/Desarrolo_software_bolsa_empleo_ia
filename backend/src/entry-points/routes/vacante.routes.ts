// ============================================
// RUTAS: Vacantes
// Endpoints para gestion de ofertas laborales
// ============================================

import { Router, Response } from 'express';
import { GestionarVacantesUseCase } from '../../application/use-cases/gestionar-vacantes';
import { VacanteRepositoryPG } from '../../infrastructure/database/postgres/vacante.repository';
import { autenticar, autorizarRoles, RequestAuthenticado } from '../middleware/auth.middleware';

const router = Router();
const vacanteRepo = new VacanteRepositoryPG();
const gestionarVacantes = new GestionarVacantesUseCase(vacanteRepo);

// POST /api/vacantes - Crear vacante (solo empresa)
router.post('/',
  autenticar,
  autorizarRoles('empresa'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const vacante = await gestionarVacantes.crearVacante({
        empresaId: req.usuario!.usuarioId,
        ...req.body,
      });
      res.status(201).json(vacante);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
);

// GET /api/vacantes - Listar vacantes (con filtros)
router.get('/', async (req: RequestAuthenticado, res: Response) => {
  try {
    const { tipoContrato, modalidad, estado, carrera } = req.query;
    const vacantes = await gestionarVacantes.listarVacantes({
      tipoContrato: tipoContrato as string,
      modalidad: modalidad as string,
      estado: (estado as string) || 'activa',
      carrera: carrera as string,
    });
    res.json(vacantes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/vacantes/buscar - Buscar vacantes por texto
router.get('/buscar', async (req: Request, res: Response) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Termino de busqueda requerido' });
    }
    const vacantes = await gestionarVacantes.buscarVacantes(q as string);
    res.json(vacantes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/vacantes/mis-vacantes - Vacantes de mi empresa
router.get('/mis-vacantes',
  autenticar,
  autorizarRoles('empresa'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const vacantes = await gestionarVacantes.listarVacantes({
        empresaId: req.usuario!.usuarioId,
      });
      res.json(vacantes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
);

// GET /api/vacantes/:id - Detalle de vacante
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const vacante = await gestionarVacantes.obtenerVacante(req.params.id);
    if (!vacante) {
      return res.status(404).json({ error: 'Vacante no encontrada' });
    }
    res.json(vacante);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/vacantes/:id - Actualizar vacante
router.put('/:id',
  autenticar,
  autorizarRoles('empresa'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const vacante = await gestionarVacantes.actualizarVacante(
        req.params.id,
        req.usuario!.usuarioId,
        req.body
      );
      res.json(vacante);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
);

// PUT /api/vacantes/:id/cerrar - Cerrar vacante
router.put('/:id/cerrar',
  autenticar,
  autorizarRoles('empresa'),
  async (req: RequestAuthenticado, res: Response) => {
    try {
      const vacante = await gestionarVacantes.cerrarVacante(
        req.params.id,
        req.usuario!.usuarioId
      );
      res.json(vacante);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
);

export default router;
