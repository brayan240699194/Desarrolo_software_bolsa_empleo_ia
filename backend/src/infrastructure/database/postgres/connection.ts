// ============================================
// ADAPTADOR: Conexion PostgreSQL
// Maneja la conexion a la base de datos
// relacional usando pg (node-postgres)
// ============================================

import { Pool } from 'pg';
import { config } from '../../config';

// Crear pool de conexiones PostgreSQL
// Un pool maneja multiples conexiones eficientemente
const pool = new Pool({
  host: config.pg.host,
  port: config.pg.port,
  database: config.pg.database,
  user: config.pg.user,
  password: config.pg.password,
  max: 20,           // Maximo de conexiones en el pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Verificar conexion al iniciar
pool.on('error', (err) => {
  console.error('Error inesperado en pool PostgreSQL:', err);
});

// Funcion para ejecutar queries
export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  const result = await pool.query(text, params);
  const duration = Date.now() - start;

  // Log en desarrollo
  if (config.nodeEnv === 'development') {
    console.log('Query ejecutado:', { text: text.substring(0, 80), duration, rows: result.rowCount });
  }

  return result;
};

// Funcion para obtener un cliente del pool (para transacciones)
export const getClient = async () => {
  const client = await pool.connect();
  return client;
};

// Verificar que la conexion funcione
export const verificarConexion = async (): Promise<boolean> => {
  try {
    await pool.query('SELECT NOW()');
    console.log('PostgreSQL conectado correctamente');
    return true;
  } catch (error) {
    console.error('Error al conectar con PostgreSQL:', error);
    return false;
  }
};

export default pool;
