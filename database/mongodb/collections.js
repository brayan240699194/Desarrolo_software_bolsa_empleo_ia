// ============================================
// BOLSA DE EMPLEO AI - Colecciones MongoDB
// Base de Datos No Relacional (Inteligente)
// ============================================
// Este archivo define las colecciones de MongoDB
// para almacenar datos dinámicos generados por IA,
// perfiles inteligentes, predicciones y logs.
// ============================================

// Colección: perfiles_ia
// Perfil inteligente dinámico generado por la IA
// para cada estudiante
const perfilesIaSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["estudiante_id", "tipo_perfil", "created_at"],
      properties: {
        estudiante_id: {
          bsonType: "string",
          description: "ID del estudiante en PostgreSQL"
        },
        tipo_perfil: {
          bsonType: "string",
          description: "Tipo de perfil sugerido (ej: Analista de datos junior)"
        },
        fortalezas: {
          bsonType: "array",
          items: { bsonType: "string" },
          description: "Lista de fortalezas identificadas por IA"
        },
        debilidades: {
          bsonType: "array",
          items: { bsonType: "string" },
          description: "Áreas de mejora identificadas"
        },
        habilidades_ia: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              nombre: { bsonType: "string" },
              nivel_actual: { bsonType: "string" },
              nivel_recomendado: { bsonType: "string" }
            }
          }
        },
        score_empleabilidad: {
          bsonType: "double",
          description: "Score general de empleabilidad (0-100)"
        },
        tendencia: {
          bsonType: "string",
          enum: ["ascendente", "estable", "descendente"],
          description: "Tendencia del perfil"
        },
        created_at: { bsonType: "date" },
        updated_at: { bsonType: "date" }
      }
    }
  }
};

// Coleccion: predicciones_empleo
// Predicciones de éxito laboral por vacante
const prediccionesEmpleoSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["estudiante_id", "vacante_id", "probabilidad"],
      properties: {
        estudiante_id: { bsonType: "string" },
        vacante_id: { bsonType: "string" },
        probabilidad: {
          bsonType: "double",
          description: "Probabilidad de contratacion (0-100)"
        },
        nivel_confianza: {
          bsonType: "string",
          enum: ["alta", "media", "baja"]
        },
        factores_positivos: {
          bsonType: "array",
          items: { bsonType: "string" }
        },
        factores_riesgo: {
          bsonType: "array",
          items: { bsonType: "string" }
        },
        sugerencias_mejora: {
          bsonType: "array",
          items: { bsonType: "string" }
        },
        created_at: { bsonType: "date" }
      }
    }
  }
};

// Coleccion: simulaciones_carrera
// Simulaciones de carrera profesional del estudiante
const simulacionesCarreraSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["estudiante_id", "carreras_sugeridas"],
      properties: {
        estudiante_id: { bsonType: "string" },
        carreras_sugeridas: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              titulo_carrera: { bsonType: "string" },
              rol_sugerido: { bsonType: "string" },
              salario_estimado_inicial: { bsonType: "double" },
              salario_estimado_5_anos: { bsonType: "double" },
              salario_estimado_10_anos: { bsonType: "double" },
              habilidades_necesarias: {
                bsonType: "array",
                items: { bsonType: "string" }
              },
              tiempo_estimado_llegada: { bsonType: "string" },
              probabilidad_exito: { bsonType: "double" }
            }
          }
        },
        created_at: { bsonType: "date" }
      }
    }
  }
};

// Coleccion: retroalimentacion_ia
// Feedback personalizado generado por IA
const retroalimentacionIaSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["estudiante_id", "tipo", "mensaje"],
      properties: {
        estudiante_id: { bsonType: "string" },
        tipo: {
          bsonType: "string",
          enum: [
            "habilidades",      // Sugerencias sobre habilidades
            "carrera",          // Orientacion de carrera
            "perfil",           // Mejoras al perfil
            "postulacion",      // Feedback sobre postulacion
            "estudio",          // Cursos recomendados
            "general"           // Feedback general
          ]
        },
        titulo: { bsonType: "string" },
        mensaje: { bsonType: "string" },
        impacto_estimado: { bsonType: "string" },
        acciones_recomendadas: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              accion: { bsonType: "string" },
              prioridad: { bsonType: "string" },
              tiempo_estimado: { bsonType: "string" }
            }
          }
        },
        leido: { bsonType: "bool" },
        aplicado: { bsonType: "bool" },
        created_at: { bsonType: "date" }
      }
    }
  }
};

// Coleccion: logs_comportamiento
// Historial de interacciones del usuario en la plataforma
// Utilizado para mejorar el modelo de recomendacion
const logsComportamientoSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["usuario_id", "accion", "created_at"],
      properties: {
        usuario_id: { bsonType: "string" },
        accion: {
          bsonType: "string",
          enum: [
            "vista_vacante",        // El usuario vio una vacante
            "postulacion",          // Se postulo a una vacante
            "rechazo_postulacion",  // Fue rechazado
            "busqueda",             // Realizo una busqueda
            "filtro_aplicado",      // Aplico filtros
            "perfil_modificado",    // Modifico su perfil
            "habilidad_agregada",   // Agrego una habilidad
            "curso_iniciado",       // Inicio un curso sugerido
            "feedback_leido",       // Leyo retroalimentacion
            "simulacion_carrera",   // Genero simulacion de carrera
            "login",                // Inicio sesion
            "logout"                // Cerro sesion
          ]
        },
        entidad_tipo: { bsonType: "string" },
        entidad_id: { bsonType: "string" },
        metadata: {
          bsonType: "object",
          properties: {
            busquedatexto: { bsonType: "string" },
            filtros: { bsonType: "object" },
            duracion_segundos: { bsonType: "int" },
            pagina_origen: { bsonType: "string" }
          }
        },
        created_at: { bsonType: "date" }
      }
    }
  }
};

// Coleccion: embeddings
// Representaciones semanticas de CVs y vacantes
// para matching inteligente basado en similitud
const embeddingsSchema = {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["tipo", "entidad_id", "vector"],
      properties: {
        tipo: {
          bsonType: "string",
          enum: ["cv", "vacante", "perfil"]
        },
        entidad_id: { bsonType: "string" },
        texto_original: { bsonType: "string" },
        vector: {
          bsonType: "array",
          items: { bsonType: "double" },
          description: "Vector embedding generado por la IA"
        },
        modelo: { bsonType: "string" },
        dimension: { bsonType: "int" },
        created_at: { bsonType: "date" }
      }
    }
  }
};

// INSTRUCCIONES DE CREACION DE COLECCIONES
// Ejecutar en MongoDB shell o Compass

/*
// Crear colecciones con validacion:

db.createCollection("perfiles_ia", perfilesIaSchema);
db.createCollection("predicciones_empleo", prediccionesEmpleoSchema);
db.createCollection("simulaciones_carrera", simulacionesCarreraSchema);
db.createCollection("retroalimentacion_ia", retroalimentacionIaSchema);
db.createCollection("logs_comportamiento", logsComportamientoSchema);
db.createCollection("embeddings", embeddingsSchema);

// Crear indices para busquedas eficientes:

db.perfiles_ia.createIndex({ estudiante_id: 1 }, { unique: true });
db.predicciones_empleo.createIndex({ estudiante_id: 1, vacante_id: 1 });
db.predicciones_empleo.createIndex({ probabilidad: -1 });
db.simulaciones_carrera.createIndex({ estudiante_id: 1 });
db.retroalimentacion_ia.createIndex({ estudiante_id: 1, tipo: 1 });
db.retroalimentacion_ia.createIndex({ created_at: -1 });
db.logs_comportamiento.createIndex({ usuario_id: 1, created_at: -1 });
db.logs_comportamiento.createIndex({ accion: 1 });
db.embeddings.createIndex({ tipo: 1, entidad_id: 1 });
*/

module.exports = {
  perfilesIaSchema,
  prediccionesEmpleoSchema,
  simulacionesCarreraSchema,
  retroalimentacionIaSchema,
  logsComportamientoSchema,
  embeddingsSchema
};
