// ============================================
// CONFIGURACION: Variables de entorno
// Carga y valida las variables de entorno
// ============================================

import dotenv from 'dotenv';

// Cargar variables del archivo .env
dotenv.config();

// Configuracion centralizada del sistema
export const config = {
  // Servidor
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  // PostgreSQL
  pg: {
    host: process.env.PG_HOST || 'localhost',
    port: parseInt(process.env.PG_PORT || '5432', 10),
    database: process.env.PG_DATABASE || 'bolsa_empleo_ai',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD || '',
  },

  // MongoDB
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/bolsa_empleo_ai',
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'secreto_por_defecto',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  // OpenAI / IA
  ai: {
    apiKey: process.env.OPENAI_API_KEY || '',
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  },

  // Frontend (para CORS)
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
};
