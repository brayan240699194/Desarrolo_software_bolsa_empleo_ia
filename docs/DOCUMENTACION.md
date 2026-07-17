# Bolsa de Empleo AI - Documentacion del Sistema

## Descripcion General

Bolsa de Empleo AI es una plataforma SaaS basada en Inteligencia Artificial disenada para instituciones de educacion superior que guia a estudiantes y egresados en su transicion al mundo laboral.

---

## Arquitectura del Sistema

### Arquitectura Hexagonal (Puertos y Adaptadores)

El proyecto sigue el patron de arquitectura hexagonal para garantizar escalabilidad y mantenibilidad:

```
backend/src/
  domain/                  # NUCLEO del sistema (sin dependencias externas)
    entities/              # Entidades de negocio
    interfaces/            # Puertos (contratos que deben implementar los adaptadores)
    value-objects/         # Objetos de valor
  application/             # Casos de uso
    use-cases/             # Logica de negocio aplicada
    services/              # Servicios de aplicacion
  infrastructure/          # Adaptadores (implementaciones concretas)
    config/                # Variables de entorno
    database/
      postgres/            # Adaptador PostgreSQL
      mongodb/             # Adaptador MongoDB
    auth/                  # Servicio de autenticacion JWT
    ai/                    # Servicio de IA (OpenAI/DeepSeek)
  entry-points/            # Puntos de entrada (API REST)
    routes/                # Rutas Express
    middleware/             # Middleware (auth, validacion)
```

### Flujo de Datos

```
HTTP Request -> Route -> Use Case -> Repository (Interface) -> Repository (Implementation) -> Database
                                  -> AI Service (Interface) -> AI Service (Implementation) -> OpenAI API
```

---

## Base de Datos

### PostgreSQL (Relacional) - Estructurada

| Tabla | Descripcion |
|-------|-------------|
| `usuarios` | Todos los usuarios del sistema |
| `estudiantes` | Informacion academica de estudiantes |
| `empresas` | Datos de empresas |
| `habilidades` | Catalogo de habilidades |
| `estudiante_habilidades` | Habilidades del estudiante (M:N) |
| `vacantes` | Ofertas laborales |
| `vacante_habilidades` | Habilidades requeridas por vacante (M:N) |
| `postulaciones` | Postulaciones a vacantes |
| `entrevistas` | Entrevistas programadas |
| `feedback_historial` | Retroalimentacion generada |
| `notificaciones` | Notificaciones del sistema |
| `reportes_empleabilidad` | Metricas agregadas |

**Archivo SQL:** `database/sql/schema.sql`

### MongoDB (No Relacional) - Datos Inteligentes

| Coleccion | Descripcion |
|-----------|-------------|
| `perfiles_ia` | Perfiles inteligentes generados por IA |
| `predicciones_empleo` | Predicciones de exito laboral |
| `simulaciones_carrera` | Simulaciones de carrera profesional |
| `retroalimentacion_ia` | Feedback personalizado por IA |
| `logs_comportamiento` | Historial de interacciones |
| `embeddings` | Representaciones semanticas para matching |

**Archivo:** `database/mongodb/collections.js`

---

## Endpoints de la API

### Autenticacion
| Metodo | Ruta | Descripcion | Auth |
|--------|------|-------------|------|
| POST | `/api/auth/registro` | Registrar usuario | No |
| POST | `/api/auth/login` | Iniciar sesion | No |
| GET | `/api/auth/perfil` | Obtener perfil | Si |

### Estudiantes
| Metodo | Ruta | Descripcion | Auth |
|--------|------|-------------|------|
| POST | `/api/estudiantes/perfil` | Crear perfil | Si |
| PUT | `/api/estudiantes/perfil` | Actualizar perfil | Si |
| GET | `/api/estudiantes/perfil` | Obtener perfil | Si |
| GET | `/api/estudiantes/listar` | Listar estudiantes | Admin |

### Vacantes
| Metodo | Ruta | Descripcion | Auth |
|--------|------|-------------|------|
| POST | `/api/vacantes` | Crear vacante | Empresa |
| GET | `/api/vacantes` | Listar vacantes | No |
| GET | `/api/vacantes/buscar` | Buscar vacantes | No |
| GET | `/api/vacantes/mis-vacantes` | Vacantes de mi empresa | Empresa |
| GET | `/api/vacantes/:id` | Detalle de vacante | No |
| PUT | `/api/vacantes/:id` | Actualizar vacante | Empresa |
| PUT | `/api/vacantes/:id/cerrar` | Cerrar vacante | Empresa |

### Postulaciones
| Metodo | Ruta | Descripcion | Auth |
|--------|------|-------------|------|
| POST | `/api/postulaciones` | Postularse | Estudiante |
| GET | `/api/postulaciones/mis-postulaciones` | Mis postulaciones | Estudiante |
| GET | `/api/postulaciones/vacante/:id` | Postulaciones de vacante | Empresa |
| PUT | `/api/postulaciones/:id/estado` | Actualizar estado | Empresa |
| PUT | `/api/postulaciones/:id/retirar` | Retirar postulacion | Estudiante |

### Inteligencia Artificial
| Metodo | Ruta | Descripcion | Auth |
|--------|------|-------------|------|
| POST | `/api/ia/perfil` | Generar perfil IA | Estudiante |
| GET | `/api/ia/perfil` | Obtener perfil IA | Estudiante |
| GET | `/api/ia/recomendaciones` | Recomendaciones de empleo | Estudiante |
| GET | `/api/ia/prediccion/:vacanteId` | Predecir exito en vacante | Estudiante |
| POST | `/api/ia/feedback` | Feedback personalizado | Estudiante |
| POST | `/api/ia/simular-carrera` | Simulacion de carrera | Estudiante |

---

## Actores del Sistema

### Estudiante/Egresado
- Registrar perfil academico y profesional
- Recibir recomendaciones de empleo por IA
- Ver probabilidad de exito por vacante
- Postularse a ofertas laborales
- Recibir retroalimentacion personalizada
- Visualizar simulaciones de carrera

### Empresa
- Publicar vacantes laborales
- Gestionar postulaciones recibidas
- Evaluar candidatos por compatibilidad IA
- Seleccionar perfiles recomendados

### Administrador (Universidad)
- Gestionar usuarios y empresas
- Supervisar vacantes publicadas
- Analizar estadisticas de empleabilidad
- Identificar brechas de formacion

---

## Tecnologias

| Capa | Tecnologia | Version |
|------|-----------|---------|
| Frontend | React/Next.js | 14.x |
| Frontend | TypeScript | 5.x |
| Frontend | Tailwind CSS | 3.x |
| Backend | Node.js | 20.x |
| Backend | Express | 4.x |
| BD Relacional | PostgreSQL | 15.x |
| BD No Relacional | MongoDB | 7.x |
| IA | OpenAI GPT-4o-mini | - |
| Auth | JWT + bcrypt | - |
| Contenedores | Docker | - |

---

## Instalacion y Ejecucion

### Con Docker (Recomendado)

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd bolsa-empleo-ai

# 2. Configurar variables de entorno
cp backend/.env.example backend/.env
# Editar backend/.env con tus credenciales

# 3. Levantar todos los servicios
docker-compose up -d

# 4. Verificar que todo funcione
docker-compose ps
```

### Instalacion Manual

```bash
# Backend
cd backend
npm install
cp .env.example .env
# Editar .env con tus credenciales de PostgreSQL y MongoDB
npm run dev

# Frontend (en otra terminal)
cd frontend
npm install
npm run dev
```

### Configuracion de Base de Datos

```bash
# PostgreSQL - Ejecutar esquema
psql -U postgres -d bolsa_empleo_ai -f database/sql/schema.sql

# MongoDB - Las colecciones se crean automaticamente al iniciar el backend
```

### Variables de Entorno (backend/.env)

```
PORT=3001
PG_HOST=localhost
PG_PORT=5432
PG_DATABASE=bolsa_empleo_ai
PG_USER=postgres
PG_PASSWORD=tu_password
MONGODB_URI=mongodb://localhost:27017/bolsa_empleo_ai
JWT_SECRET=tu_jwt_secret
OPENAI_API_KEY=tu_api_key
OPENAI_MODEL=gpt-4o-mini
FRONTEND_URL=http://localhost:3000
```

---

## Estructura de Paginas del Frontend

```
frontend/src/app/
  page.tsx                          # Landing page
  (auth)/
    login/page.tsx                  # Inicio de sesion
    registro/page.tsx               # Registro de usuarios
  (dashboard)/
    layout.tsx                      # Layout del dashboard
    estudiante/
      dashboard/page.tsx            # Dashboard principal
      perfil/page.tsx               # Perfil academico
      empleos/page.tsx              # Empleos recomendados
      postulaciones/page.tsx        # Mis postulaciones
      perfil-ia/page.tsx            # Perfil inteligente IA
      simulador/page.tsx            # Simulador de carrera
      feedback/page.tsx             # Retroalimentacion IA
    empresa/
      dashboard/page.tsx            # Dashboard empresa
      perfil/page.tsx               # Perfil empresa
      vacantes/page.tsx             # Mis vacantes
      nueva-vacante/page.tsx        # Publicar vacante
      postulaciones/page.tsx        # Postulaciones recibidas
      candidatos/page.tsx           # Candidatos
    admin/
      dashboard/page.tsx            # Dashboard admin
      usuarios/page.tsx             # Gestionar usuarios
      empresas/page.tsx             # Gestionar empresas
      empleabilidad/page.tsx        # Metricas empleabilidad
      reportes/page.tsx             # Reportes
```

---

## Funcionalidades de IA

1. **Perfil Inteligente**: Analiza habilidades, intereses y rendimiento para generar un perfil dinamico
2. **Recomendacion de Empleo**: Calcula compatibilidad entre perfil del estudiante y vacantes
3. **Prediccion de Exito**: Estima probabilidad de contratacion por vacante
4. **Feedback Personalizado**: Genera orientacion sobre habilidades, cursos y especializaciones
5. **Simulacion de Carrera**: Proyecta rutas profesionales con evolucion salarial
6. **Matching Semantico**: Usa embeddings para matching inteligente de CVs y vacantes

---

## Requerimientos Funcionales Cubiertos

- RF01: Registro de estudiantes y egresados
- RF02: Registro de empresas
- RF03: Inicio de sesion con roles
- RF04: Perfil completo del estudiante
- RF05: Gestion de vacantes laborales
- RF06: Evaluacion inteligente de habilidades
- RF07: Recomendaciones personalizadas por IA
- RF08: Score de compatibilidad y prediccion
- RF09: Postulaciones y seguimiento
- RF10: Dashboard por rol de usuario
