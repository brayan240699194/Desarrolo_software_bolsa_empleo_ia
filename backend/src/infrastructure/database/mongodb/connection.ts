// ============================================
// ADAPTADOR: Conexion MongoDB
// Maneja la conexion a la base de datos no
// relacional usando mongoose
// ============================================

import mongoose from 'mongoose';
import { config } from '../../config';

// Funcion para conectar a MongoDB
export const conectarMongoDB = async (): Promise<boolean> => {
  try {
    await mongoose.connect(config.mongodb.uri);
    console.log('MongoDB conectado correctamente');
    return true;
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error);
    return false;
  }
};

// ============================================
// ESQUEMAS DE MONGOOSE
// Definen la estructura de las colecciones
// ============================================

// Esquema: Perfiles IA
const perfilIASchema = new mongoose.Schema({
  estudiante_id: { type: String, required: true, unique: true },
  tipo_perfil: { type: String, required: true },
  fortalezas: [String],
  debilidades: [String],
  habilidades_ia: [{
    nombre: String,
    nivel_actual: String,
    nivel_recomendado: String,
  }],
  score_empleabilidad: { type: Number, default: 50 },
  tendencia: { type: String, enum: ['ascendente', 'estable', 'descendente'] },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

// Esquema: Predicciones de empleo
const prediccionSchema = new mongoose.Schema({
  estudiante_id: { type: String, required: true },
  vacante_id: { type: String, required: true },
  probabilidad: { type: Number, required: true },
  nivel_confianza: { type: String, enum: ['alta', 'media', 'baja'] },
  factores_positivos: [String],
  factores_riesgo: [String],
  sugerencias_mejora: [String],
  created_at: { type: Date, default: Date.now },
});

// Esquema: Simulaciones de carrera
const simulacionSchema = new mongoose.Schema({
  estudiante_id: { type: String, required: true, unique: true },
  carreras_sugeridas: [{
    titulo_carrera: String,
    rol_sugerido: String,
    salario_estimado_inicial: Number,
    salario_estimado_5_anos: Number,
    salario_estimado_10_anos: Number,
    habilidades_necesarias: [String],
    tiempo_estimado_llegada: String,
    probabilidad_exito: Number,
  }],
  created_at: { type: Date, default: Date.now },
});

// Esquema: Retroalimentacion IA
const retroalimentacionSchema = new mongoose.Schema({
  estudiante_id: { type: String, required: true },
  tipo: { type: String, required: true },
  titulo: String,
  mensaje: { type: String, required: true },
  impacto_estimado: String,
  acciones_recomendadas: [{
    accion: String,
    prioridad: String,
    tiempo_estimado: String,
  }],
  leido: { type: Boolean, default: false },
  aplicado: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now },
});

// Esquema: Logs de comportamiento
const logSchema = new mongoose.Schema({
  usuario_id: { type: String, required: true },
  accion: { type: String, required: true },
  entidad_tipo: String,
  entidad_id: String,
  metadata: mongoose.Schema.Types.Mixed,
  created_at: { type: Date, default: Date.now },
});

// Crear indices para busquedas eficientes
prediccionSchema.index({ estudiante_id: 1, vacante_id: 1 });
retroalimentacionSchema.index({ estudiante_id: 1, created_at: -1 });
logSchema.index({ usuario_id: 1, created_at: -1 });
logSchema.index({ accion: 1 });

// Exportar modelos de Mongoose
export const PerfilIA = mongoose.model('PerfilIA', perfilIASchema);
export const Prediccion = mongoose.model('Prediccion', prediccionSchema);
export const Simulacion = mongoose.model('Simulacion', simulacionSchema);
export const Retroalimentacion = mongoose.model('Retroalimentacion', retroalimentacionSchema);
export const LogComportamiento = mongoose.model('LogComportamiento', logSchema);
