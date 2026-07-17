// ============================================
// ADAPTADOR: Servicio de IA (OpenAI / DeepSeek)
// Implementa IServicioIA usando la API de OpenAI
// para generar recomendaciones, predicciones y feedback
// ============================================
// NOTA: Este servicio usa GPT-4o-mini por defecto.
// Para usar DeepSeek, cambiar OPENAI_API_KEY y
// OPENAI_MODEL en el archivo .env
// ============================================

import OpenAI from 'openai';
import { config } from '../config';
import {
  IServicioIA,
  RecomendacionEmpleo,
  PrediccionExito,
  FeedbackIA,
  PerfilIA,
  SimulacionCarrera
} from '../../../domain/interfaces/servicio-ia';

export class ServicioIAOpenAI implements IServicioIA {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: config.ai.apiKey,
    });
  }

  // Generar perfil inteligente del estudiante
  async generarPerfilInteligente(perfilEstudiante: any): Promise<PerfilIA> {
    const prompt = `
Eres un experto en orientacion laboral. Analiza el siguiente perfil de estudiante y genera un perfil inteligente.

DATOS DEL ESTUDIANTE:
- Carrera: ${perfilEstudiante.carrera || 'No especificada'}
- Universidad: ${perfilEstudiante.universidad || 'No especificada'}
- Semestre: ${perfilEstudiante.semestreActual || 'N/A'}
- Promedio: ${perfilEstudiante.promedio || 'N/A'}
- Experiencia: ${perfilEstudiante.anosExperiencia || 0} anos
- Egresado: ${perfilEstudiante.esEgresado ? 'Si' : 'No'}
- Habilidades: ${JSON.stringify(perfilEstudiante.habilidades || [])}
- Intereses: ${JSON.stringify(perfilEstudiante.intereses || [])}

Responde SOLO con un JSON valido con esta estructura:
{
  "tipoPerfil": "tipo de perfil sugerido",
  "fortalezas": ["fortaleza1", "fortaleza2", "fortaleza3"],
  "debilidades": ["debilidad1", "debilidad2"],
  "habilidades": [
    {"nombre": "hab", "nivelActual": "basico/intermedio/avanzado", "nivelRecomendado": "nivel"}
  ],
  "scoreEmpleabilidad": 75,
  "tendencia": "ascendente/estable/descendente"
}`;

    const respuesta = await this.llamarIA(prompt);
    return this.parsearJSON<PerfilIA>(respuesta);
  }

  // Generar recomendaciones de empleo
  async recomendarEmpleos(estudianteId: string, vacantes: any[]): Promise<RecomendacionEmpleo[]> {
    const prompt = `
Eres un sistema de recomendacion de empleo. Dado el perfil del estudiante y las vacantes disponibles,
recomienda las 5 mejores opciones ordenadas por compatibilidad.

ESTUDIANTE:
- Carrera: ${estudianteId}
- Vacantes disponibles: ${vacantes.length}

VACANTES (resumen):
${vacantes.slice(0, 20).map((v, i) => `${i + 1}. ${v.titulo} - ${v.tipoContrato || 'N/A'} - ${v.modalidad || 'N/A'}`).join('\n')}

Responde SOLO con un JSON valido: [
  {
    "vacanteId": "id",
    "tituloVacante": "titulo",
    "empresa": "nombre empresa",
    "compatibilidad": 85,
    "probabilidadExito": "alta/media/baja",
    "razones": ["razon1", "razon2"]
  }
]`;

    const respuesta = await this.llamarIA(prompt);
    return this.parsearJSON<RecomendacionEmpleo[]>(respuesta);
  }

  // Predecir probabilidad de exito en una vacante
  async predecirExito(estudiante: any, vacante: any): Promise<PrediccionExito> {
    const prompt = `
Analiza la compatibilidad entre este estudiante y esta vacante.
Estudiante: carrera=${estudiante.carrera}, promedio=${estudiante.promedio}, experiencia=${estudiante.anosExperiencia} anos
Vacante: titulo=${vacante.titulo}, experiencia_requerida=${vacante.experienciaRequerida || 'N/A'}

Responde SOLO con un JSON valido:
{
  "probabilidad": 72,
  "nivelConfianza": "alta/media/baja",
  "factoresPositivos": ["factor1", "factor2"],
  "factoresRiesgo": ["riesgo1"],
  "sugerenciasMejora": ["sugerencia1", "sugerencia2"]
}`;

    const respuesta = await this.llamarIA(prompt);
    return this.parsearJSON<PrediccionExito>(respuesta);
  }

  // Generar retroalimentacion personalizada
  async generarFeedback(estudiante: any, contexto: string): Promise<FeedbackIA> {
    const prompt = `
Eres un orientador profesional experto. Genera retroalimentacion personalizada para este estudiante.
Contexto: ${contexto}
Estudiante: carrera=${estudiante.carrera}, semestre=${estudiante.semestreActual}, promedio=${estudiante.promedio}

Responde SOLO con un JSON valido:
{
  "tipo": "habilidades/carrera/perfil/general",
  "titulo": "Titulo del feedback",
  "mensaje": "Mensaje detallado y constructivo (2-3 parrafos)",
  "impactoEstimado": "Descripcion del impacto esperado",
  "accionesRecomendadas": [
    {"accion": "Que hacer", "prioridad": "alta/media/baja", "tiempoEstimado": "2 semanas"}
  ]
}`;

    const respuesta = await this.llamarIA(prompt);
    return this.parsearJSON<FeedbackIA>(respuesta);
  }

  // Generar simulacion de carrera profesional
  async simularCarrera(estudiante: any): Promise<SimulacionCarrera[]> {
    const prompt = `
Basado en el perfil de este estudiante, genera 3 posibles rutas de carrera profesional.
Estudiante: carrera=${estudiante.carrera}, experiencia=${estudiante.anosExperiencia} anos, promedio=${estudiante.promedio}

Responde SOLO con un JSON valido: [
  {
    "tituloCarrera": "Titulo de la carrera sugerida",
    "rolSugerido": "Rol especifico",
    "salarioEstimadoInicial": 600,
    "salarioEstimado5Anos": 1200,
    "salarioEstimado10Anos": 2500,
    "habilidadesNecesarias": ["hab1", "hab2"],
    "tiempoEstimadoLlegada": "2 anos",
    "probabilidadExito": 78
  }
]`;

    const respuesta = await this.llamarIA(prompt);
    return this.parsearJSON<SimulacionCarrera[]>(respuesta);
  }

  // Calcular compatibilidad numerica (0-100)
  async calcularCompatibilidad(estudiante: any, vacante: any): Promise<number> {
    const prompt = `
Calcula un score de compatibilidad (0-100) entre este estudiante y esta vacante.
Estudiante: carrera=${estudiante.carrera}, promedio=${estudiante.promedio}, experiencia=${estudiante.anosExperiencia} anos
Vacante: titulo=${vacante.titulo}, experiencia_requerida=${vacante.experienciaRequerida}, carrera_requerida=${vacante.carreraRequerida}

Responde SOLO con un numero entero entre 0 y 100.`;

    const respuesta = await this.llamarIA(prompt);
    const numero = parseInt(respuesta.trim(), 10);
    return isNaN(numero) ? 50 : Math.min(100, Math.max(0, numero));
  }

  // Metodo privado: Llamar a la API de OpenAI
  private async llamarIA(prompt: string): Promise<string> {
    try {
      const completion = await this.openai.chat.completions.create({
        model: config.ai.model,
        messages: [
          {
            role: 'system',
            content: 'Eres un experto en orientacion laboral y analisis de perfiles profesionales. Responde siempre con JSON valido, sin texto adicional.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000,
      });

      return completion.choices[0]?.message?.content || '{}';
    } catch (error) {
      console.error('Error al llamar a la IA:', error);
      throw new Error('Error al procesar solicitud de IA');
    }
  }

  // Metodo privado: Parsear respuesta JSON de la IA
  private parsearJSON<T>(respuesta: string): T {
    try {
      // Limpiar posibles caracteres extra
      let limpia = respuesta.trim();
      if (limpia.startsWith('```json')) {
        limpia = limpia.slice(7, -3);
      } else if (limpia.startsWith('```')) {
        limpia = limpia.slice(3, -3);
      }
      return JSON.parse(limpia) as T;
    } catch (error) {
      console.error('Error al parsear respuesta IA:', error);
      throw new Error('Respuesta invalida del servicio de IA');
    }
  }
}
