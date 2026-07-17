# ============================================
# GUIA: Creacion de Bases de Datos
# Bolsa de Empleo AI
# ============================================
# Este documento explica paso a paso como
# crear y configurar las bases de datos
# PostgreSQL y MongoDB del proyecto
# ============================================


# -------------------------------------------
# PARTE 1: POSTGRESQL (Base de Datos Relacional)
# -------------------------------------------

# OPCION A: Usar Docker (Recomendado)
# -----------------------------------
# 1. Levantar solo PostgreSQL con Docker:
docker run --name bolsa_postgres -e POSTGRES_PASSWORD=postgres123 -e POSTGRES_DB=bolsa_empleo_ai -p 5432:5432 -d postgres:15-alpine

# 2. Esperar 10 segundos para que PostgreSQL inicie completamente

# 3. Ejecutar el esquema SQL para crear todas las tablas:
docker exec -i bolsa_postgres psql -U postgres -d bolsa_empleo_ai < database/sql/schema.sql

# 4. Verificar que las tablas se crearon correctamente:
docker exec -it bolsa_postgres psql -U postgres -d bolsa_empleo_ai -c "\dt"


# OPCION B: Instalacion Local
# -----------------------------------
# 1. Instalar PostgreSQL desde https://www.postgresql.org/download/
#    - Durante la instalacion, recordar la password del usuario postgres
#    - Puerto por defecto: 5432

# 2. Abrir pgAdmin o la linea de comandos (psql)

# 3. Crear la base de datos:
#    En pgAdmin: Click derecho en "Databases" > Create > Database
#    Nombre: bolsa_empleo_ai
#
#    O por consola:
psql -U postgres -c "CREATE DATABASE bolsa_empleo_ai;"

# 4. Ejecutar el esquema SQL:
psql -U postgres -d bolsa_empleo_ai -f database/sql/schema.sql

# 5. Verificar las tablas:
psql -U postgres -d bolsa_empleo_ai -c "\dt"

# Deberias ver estas tablas:
#   - usuarios
#   - estudiantes
#   - empresas
#   - habilidades
#   - estudiante_habilidades
#   - intereses_profesionales
#   - vacantes
#   - vacante_habilidades
#   - postulaciones
#   - entrevistas
#   - cursos_formacion
#   - feedback_historial
#   - notificaciones
#   - reportes_empleabilidad


# -------------------------------------------
# PARTE 2: MONGODB (Base de Datos No Relacional)
# -------------------------------------------

# OPCION A: Usar Docker (Recomendado)
# -----------------------------------
# 1. Levantar solo MongoDB con Docker:
docker run --name bolsa_mongo -p 27017:27017 -d mongo:7

# 2. MongoDB esta listo. Las colecciones se crearan automaticamente
#    cuando el backend inicie por primera vez.


# OPCION B: Instalacion Local
# -----------------------------------
# 1. Instalar MongoDB desde https://www.mongodb.com/try/download/community
#    - Seleccionar "Complete" installation
#    - Puerto por defecto: 27017

# 2. Verificar que MongoDB esta corriendo:
#    En Windows, abrir PowerShell como administrador:
net start MongoDB

# 3. Abrir MongoDB Compass (se instala con MongoDB) y conectar a:
mongodb://localhost:27017

# 4. Crear la base de datos manualmente (opcional, el backend la crea):
#    En MongoDB Compass:
#    - Click en "Create Database"
#    - Database Name: bolsa_empleo_ai
#    - Collection Name: perfiles_ia
#    - Click "Create Database"

# 5. Crear las colecciones restantes desde la consola de MongoDB:
#    Abrir mongosh en una terminal:
mongosh

#    Dentro de mongosh ejecutar:
use bolsa_empleo_ai

db.createCollection("perfiles_ia")
db.createCollection("predicciones_empleo")
db.createCollection("simulaciones_carrera")
db.createCollection("retroalimentacion_ia")
db.createCollection("logs_comportamiento")
db.createCollection("embeddings")

# 6. Crear indices para busquedas eficientes:
db.perfiles_ia.createIndex({ estudiante_id: 1 }, { unique: true })
db.predicciones_empleo.createIndex({ estudiante_id: 1, vacante_id: 1 })
db.predicciones_empleo.createIndex({ probabilidad: -1 })
db.simulaciones_carrera.createIndex({ estudiante_id: 1 })
db.retroalimentacion_ia.createIndex({ estudiante_id: 1, created_at: -1 })
db.logs_comportamiento.createIndex({ usuario_id: 1, created_at: -1 })
db.logs_comportamiento.createIndex({ accion: 1 })
db.embeddings.createIndex({ tipo: 1, entidad_id: 1 })

# 7. Verificar las colecciones:
show collections

# Deberias ver:
#   - embeddings
#   - logs_comportamiento
#   - perfiles_ia
#   - predicciones_empleo
#   - retroalimentacion_ia
#   - simulaciones_carrera

# 8. Salir de mongosh:
exit


# -------------------------------------------
# PARTE 3: VERIFICACION FINAL
# -------------------------------------------

# PostgreSQL - Verificar datos iniciales:
psql -U postgres -d bolsa_empleo_ai -c "SELECT COUNT(*) FROM habilidades;"
# Deberia mostrar ~35 habilidades pre-cargadas

# MongoDB - Verificar base de datos:
mongosh --eval "use bolsa_empleo_ai; db.getCollectionNames()"

# Ambos deben responder sin errores


# -------------------------------------------
# RESUMEN DE CREDENCIALES
# -------------------------------------------
#
# PostgreSQL:
#   Host: localhost
#   Port: 5432
#   Database: bolsa_empleo_ai
#   User: postgres
#   Password: postgres123 (Docker) o la que configuraste
#
# MongoDB:
#   URI: mongodb://localhost:27017/bolsa_empleo_ai
#   Sin autenticacion por defecto
#
# -------------------------------------------
# FIN DE LA GUIA
# -------------------------------------------
