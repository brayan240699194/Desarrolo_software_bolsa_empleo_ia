# ============================================
# GUIA: Ejecucion del Proyecto
# Bolsa de Empleo AI
# ============================================
# Este documento explica paso a paso como
# levantar y ejecutar todo el proyecto
# ============================================


# -------------------------------------------
# REQUISITOS PREVIOS
# -------------------------------------------
#
# Para ejecutar el proyecto necesitas tener instalado:
#
# - Node.js version 18 o superior
#   Descargar desde: https://nodejs.org/
#   Verificar: node --version
#
# - npm (viene con Node.js)
#   Verificar: npm --version
#
# - Docker (opcional pero recomendado)
#   Descargar desde: https://www.docker.com/products/docker-desktop
#   Verificar: docker --version
#
# - Git
#   Descargar desde: https://git-scm.com/
#   Verificar: git --version


# -------------------------------------------
# PARTE 1: EJECUCION CON DOCKER (RECOMENDADO)
# -------------------------------------------
# Este metodo levanta todo automaticamente:
# PostgreSQL, MongoDB, Backend y Frontend


# Paso 1: Clonar o navegar al proyecto
cd C:\Proyecto_software2


# Paso 2: Configurar variables de entorno del backend
# Copiar el archivo de ejemplo y editarlo:
copy backend\.env.example backend\.env

# Abrir backend\.env con cualquier editor y configurar:
#   - OPENAI_API_KEY: Tu API key de OpenAI (necesaria para IA)
#   - JWT_SECRET: Cualquier texto secreto largo
#   - Las demas dejarlas con los valores por defecto


# Paso 3: Levantar todos los servicios
docker-compose up -d

# Esto tarda la primera vez (descarga imagenes Docker)
# Puede tomar 3-5 minutos


# Paso 4: Verificar que todos los servicios estan corriendo
docker-compose ps

# Todos deben mostrar "Up" o "running":
#   bolsa_empleo_postgres  -> Up
#   bolsa_empleo_mongo     -> Up
#   bolsa_empleo_backend   -> Up
#   bolsa_empleo_frontend  -> Up


# Paso 5: Abrir el navegador
# Frontend: http://localhost:3000
# Backend API: http://localhost:3001/api/health


# Comandos utiles de Docker:
# Ver logs del backend:
docker-compose logs backend

# Ver logs del frontend:
docker-compose logs frontend

# Detener todo:
docker-compose down

# Detener y eliminar volumes (reiniciar limpio):
docker-compose down -v


# -------------------------------------------
# PARTE 2: EJECUCION MANUAL (SIN DOCKER)
# -------------------------------------------
# Este metodo requiere PostgreSQL y MongoDB
# instalados localmente


# ---- PASO 1: Crear bases de datos ----
# Seguir la guia: docs/GUIA_BASES_DATOS.md

# Resumen rapido:
#   PostgreSQL: Crear DB "bolsa_empleo_ai" y ejecutar schema.sql
#   MongoDB: Iniciar mongosh y crear colecciones (o dejar que el backend las cree)


# ---- PASO 2: Configurar el Backend ----

# Navegar a la carpeta del backend
cd C:\Proyecto_software2\backend

# Instalar dependencias
npm install

# Copiar y configurar variables de entorno
copy .env.example .env

# Abrir .env y editar las siguientes variables:
#
#   PG_HOST=localhost
#   PG_PORT=5432
#   PG_DATABASE=bolsa_empleo_ai
#   PG_USER=postgres
#   PG_PASSWORD=tu_password_aqui        <-- CAMBIAR
#
#   MONGODB_URI=mongodb://localhost:27017/bolsa_empleo_ai
#
#   JWT_SECRET=tu_jwt_secret_aqui       <-- CAMBIAR por algo seguro
#
#   OPENAI_API_KEY=tu_api_key_aqui      <-- CAMBIAR (requerida para IA)
#   OPENAI_MODEL=gpt-4o-mini
#
#   FRONTEND_URL=http://localhost:3000


# Iniciar el backend en modo desarrollo
npm run dev

# Deberias ver en la consola:
# ============================================
#   Bolsa de Empleo AI - Backend API
# ============================================
#   Servidor: http://localhost:3001
#   API:      http://localhost:3001/api
#   Entorno:  development
# ============================================
# PostgreSQL conectado correctamente
# MongoDB conectado correctamente


# IMPORTANTE: Mantener esta terminal abierta.
# Abrir una NUEVA terminal para el frontend.


# ---- PASO 3: Configurar el Frontend ----

# En una nueva terminal, navegar al frontend
cd C:\Proyecto_software2\frontend

# Instalar dependencias
npm install

# Iniciar el frontend en modo desarrollo
npm run dev

# Deberias ver:
#   - Ready on http://localhost:3000
#   - Compilando...


# ---- PASO 4: Probar el sistema ----

# Abrir el navegador en: http://localhost:3000
# Deberia mostrar la landing page de Bolsa de Empleo AI


# -------------------------------------------
# PARTE 3: PROBAR LA APLICACION
# -------------------------------------------


# ---- 3.1: Registrar un estudiante ----

# 1. Ir a http://localhost:3000
# 2. Click en "Registrarse"
# 3. Completar el formulario:
#    - Tipo de cuenta: Estudiante / Egresado
#    - Nombre: Juan Perez
#    - Email: juan@uni.edu.co
#    - Contrasena: 123456
# 4. Click en "Crear Cuenta"
# 5. Se redirige al Dashboard del estudiante


# ---- 3.2: Completar perfil del estudiante ----

# 1. En el menu lateral, click en "Mi Perfil"
# 2. Completar informacion academica:
#    - Universidad: Universidad Nacional
#    - Facultad: Ingenieria
#    - Carrera: Ingenieria de Sistemas
#    - Semestre: 8
#    - Promedio: 4.2
#    - Ciudad: Guayaquil
# 3. Click en "Guardar Perfil"


# ---- 3.3: Generar Perfil IA ----

# 1. En el menu lateral, click en "Perfil IA"
# 2. Click en "Generar Mi Perfil IA"
# 3. La IA analizara el perfil y mostrara:
#    - Tipo de perfil sugerido
#    - Score de empleabilidad
#    - Fortalezas y debilidades
#    - Habilidades a mejorar
# NOTA: Requiere OPENAI_API_KEY configurada


# ---- 3.4: Ver recomendaciones de empleo ----

# 1. En el menu lateral, click en "Empleos Recomendados"
# 2. Se muestran vacantes ordenadas por compatibilidad
# 3. Click en "Postularme" para postularse


# ---- 3.5: Simular carrera profesional ----

# 1. En el menu lateral, click en "Simulador Carrera"
# 2. Click en "Generar Simulacion"
# 3. La IA mostrara 3 rutas profesionales con:
#    - Titulo y rol sugerido
#    - Evolucion salarial (inicial, 5 anos, 10 anos)
#    - Habilidades necesarias
#    - Tiempo estimado


# ---- 3.6: Obtener feedback ----

# 1. En el menu lateral, click en "Feedback"
# 2. Click en los botones para generar retroalimentacion:
#    - Habilidades
#    - Orientacion de Carrera
#    - Mejora de Perfil
#    - Feedback General


# ---- 3.7: Registrar una empresa ----

# 1. Cerrar sesion del estudiante
# 2. Ir a Registro
# 3. Seleccionar tipo: Empresa
# 4. Completar datos:
#    - Nombre: TechCorp S.A.
#    - Email: rrhh@techcorp.com
#    - Contrasena: 123456
# 5. Ir a Dashboard de empresa
# 6. Click en "Nueva Vacante"
# 7. Completar formulario de vacante:
#    - Titulo: Desarrollador Frontend Junior
#    - Descripcion: Buscamos desarrollador...
#    - Tipo: Tiempo completo
#    - Modalidad: Hibrido
#    - Salario: 2000000 - 3500000
# 8. Publicar vacante


# ---- 3.8: Ver como administrador ----

# 1. Cerrar sesion
# 2. Registrar usuario con rol: administrador
#    (o crear directamente en PostgreSQL):
#    INSERT INTO usuarios (email, password_hash, rol, nombre)
#    VALUES ('admin@uni.edu.co', '<hash>', 'administrador', 'Admin');
# 3. Ir a Dashboard de administrador
# 4. Ver metricas de empleabilidad


# -------------------------------------------
# PARTE 4: COMANDOS UTILES
# -------------------------------------------


# ---- Backend ----

# Iniciar en desarrollo (con auto-reload):
cd backend
npm run dev

# Compilar para produccion:
npm run build

# Iniciar en produccion:
npm start


# ---- Frontend ----

# Iniciar en desarrollo:
cd frontend
npm run dev

# Compilar para produccion:
npm run build

# Iniciar en produccion:
npm start


# ---- Base de Datos ----

# PostgreSQL - Abrir consola:
psql -U postgres -d bolsa_empleo_ai

# PostgreSQL - Ver tablas:
\dt

# PostgreSQL - Ver habilidades cargadas:
SELECT COUNT(*) FROM habilidades;

# MongoDB - Abrir consola:
mongosh

# MongoDB - Ver colecciones:
use bolsa_empleo_ai
show collections


# ---- Docker ----

# Ver estado de servicios:
docker-compose ps

# Ver logs en tiempo real:
docker-compose logs -f

# Reiniciar un servicio especifico:
docker-compose restart backend

# Detener todo:
docker-compose down

# Reconstruir despues de cambios:
docker-compose up -d --build


# -------------------------------------------
# PARTE 5: SOLUCION DE PROBLEMAS
# -------------------------------------------


# PROBLEMA: "Error: listen EADDRINUSE: address already in use :::3001"
# SOLUCION: Otro proceso usa el puerto 3001
#   netstat -ano | findstr :3001
#   taskkill /PID <numero_proceso> /F


# PROBLEMA: "Error: connect ECONNREFUSED 127.0.0.1:5432"
# SOLUCION: PostgreSQL no esta corriendo
#   Windows: net start postgresql-x64-15
#   Docker: docker start bolsa_postgres


# PROBLEMA: "Error: connect ECONNREFUSED 127.0.0.1:27017"
# SOLUCION: MongoDB no esta corriendo
#   Windows: net start MongoDB
#   Docker: docker start bolsa_mongo


# PROBLEMA: "error: relation 'usuarios' does not exist"
# SOLUCION: Las tablas no se crearon
#   Ejecutar: psql -U postgres -d bolsa_empleo_ai -f database/sql/schema.sql


# PROBLEMA: "Error: OPENAI_API_KEY not set"
# SOLUCION: Falta configurar la API key de OpenAI
#   Abrir backend/.env y agregar:
#   OPENAI_API_KEY=sk-tu-api-key-aqui


# PROBLEMA: Frontend no conecta con Backend
# SOLUCION: Verificar CORS
#   1. Backend debe estar en puerto 3001
#   2. Frontend en puerto 3000
#   3. En backend/.env: FRONTEND_URL=http://localhost:3000


# PROBLEMA: "npm ERR! code ELSPROBLEMS" al instalar
# SOLUCION: Limpiar cache de npm
#   npm cache clean --force
#   rm -rf node_modules
#   npm install


# -------------------------------------------
# PARTE 6: URLs DEL SISTEMA
# -------------------------------------------
#
# Frontend:          http://localhost:3000
# Backend API:       http://localhost:3001/api
# Health Check:      http://localhost:3001/api/health
# PostgreSQL:        localhost:5432
# MongoDB:           localhost:27017
#
# -------------------------------------------
# FIN DE LA GUIA
# -------------------------------------------
