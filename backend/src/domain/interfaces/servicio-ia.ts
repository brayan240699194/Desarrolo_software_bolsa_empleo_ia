// ============================================
// PUERTO DE ENTRADA: Servicio de IA
// Define las operaciones del motor de IA
// para recomendaciones, predicciones y feedback
// ============================================

// Resultado de una recomendacion de empleo
export interface RecomendacionEmpleo {
  vacanteId: string;
  tituloVacante: string;
  empresa: string;
  compatibilidad: number;     // 0-100
  probabilidadExito: string;  // 'alta' | 'media' | 'baja'
  razones: string[];
}

// Resultado de prediccion de exito laboral
export interface PrediccionExito {
  probabilidad: number;       // 0-100
  nivelConfianza: string;     // 'alta' | 'media' | 'baja'
  factoresPositivos: string[];
  factoresRiesgo: string[];
  sugerenciasMejora: string[];
}

// Resultado de feedback personalizado
export interface FeedbackIA {
  tipo: string;
  titulo: string;
  mensaje: string;
  impactoEstimado: string;
  accionesRecomendadas: {
    accion: string;
    prioridad: string;
    tiempoEstimado: string;
  }[];
}

// Resultado de perfil generado por IA
export interface PerfilIA {
  tipoPerfil: string;
  fortalezas: string[];
  debilidades: string[];
  habilidades: {
    nombre: string;
    nivelActual: string;
    nivelRecomendado: string;
  }[];
  scoreEmpleabilidad: number;
  tendencia: 'ascendente' | 'estable' | 'descendente';
}

// Resultado de simulacion de carrera
export interface SimulacionCarrera {
  tituloCarrera: string;
  rolSugerido: string;
  salarioEstimadoInicial: number;
  salarioEstimado5Anos: number;
  salarioEstimado10Anos: number;
  habilidadesNecesarias: string[];
  tiempoEstimadoLlegada: string;
  probabilidadExito: number;
}

export interface IServicioIA {
  // Generar perfil inteligente del estudiante
  generarPerfilInteligente(perfilEstudiante: any): Promise<PerfilIA>;

  // Obtener recomendaciones de empleo para un estudiante
  recomendarEmpleos(estudianteId: string, vacantes: any[]): Promise<RecomendacionEmpleo[]>;

  // Predecir probabilidad de exito en una vacante
  predecirExito(estudiante: any, vacante: any): Promise<PrediccionExito>;

  // Generar feedback personalizado
  generarFeedback(estudiante: any, contexto: string): Promise<FeedbackIA>;

  // Generar simulacion de carrera profesional
  simularCarrera(estudiante: any): Promise<SimulacionCarrera[]>;

  // Calcular score de compatibilidad entre estudiante y vacante
  calcularCompatibilidad(estudiante: any, vacante: any): Promise<number>;
}
