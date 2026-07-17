// ============================================
// SERVIDOR PRINCIPAL
// Configura Express, middleware, rutas y
// conecta las bases de datos
// ============================================

import express from 'express';
import cors from 'cors';
import { config } from './infrastructure/config';
import { verificarConexion } from './infrastructure/database/postgres/connection';
import { conectarMongoDB } from './infrastructure/database/mongodb/connection';

// Importar rutas
import authRoutes from './entry-points/routes/auth.routes';
import estudianteRoutes from './entry-points/routes/estudiante.routes';
import vacanteRoutes from './entry-points/routes/vacante.routes';
import postulacionRoutes from './entry-points/routes/postulacion.routes';
import iaRoutes from './entry-points/routes/ia.routes';

// Crear app Express
const app = express();

// ============================================
// MIDDLEWARE GLOBALES
// ============================================

// Permitir peticiones desde el frontend
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}));

// Parsear JSON en las peticiones
app.use(express.json({ limit: '10mb' }));

// Parsear URL encoded
app.use(express.urlencoded({ extended: true }));

// ============================================
// RUTAS DE LA API
// ============================================

// Ruta de salud del servidor
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mensaje: 'Bolsa de Empleo AI - API funcionando',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Registrar rutas
app.use('/api/auth', authRoutes);
app.use('/api/estudiantes', estudianteRoutes);
app.use('/api/vacantes', vacanteRoutes);
app.use('/api/postulaciones', postulacionRoutes);
app.use('/api/ia', iaRoutes);

// Ruta 404 - Recurso no encontrado
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejador global de errores
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// ============================================
// INICIAR SERVIDOR
// ============================================
const iniciarServidor = async () => {
  // Conectar a las bases de datos
  const pgOk = await verificarConexion();
  const mongoOk = await conectarMongoDB();

  if (!pgOk) {
    console.error('No se pudo conectar a PostgreSQL. Verifica la configuracion en .env');
    process.exit(1);
  }

  if (!mongoOk) {
    console.warn('Advertencia: No se pudo conectar a MongoDB. Algunas funcionalidades de IA no estaran disponibles.');
  }

  // Iniciar servidor HTTP
  app.listen(config.port, () => {
    console.log('============================================');
    console.log('  Bolsa de Empleo AI - Backend API');
    console.log('============================================');
    console.log(`  Servidor: http://localhost:${config.port}`);
    console.log(`  API:      http://localhost:${config.port}/api`);
    console.log(`  Entorno:  ${config.nodeEnv}`);
    console.log('============================================');
  });
};

// Ejecutar
iniciarServidor();

export default app;
