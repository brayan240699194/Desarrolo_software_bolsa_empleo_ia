-- ============================================
-- BOLSA DE EMPLEO AI - SQL COMPLETO
-- Esquema + Datos de Prueba
-- ============================================
-- Ejecutar con:
--   psql -U postgres -f database/sql/completo.sql
-- O con Docker:
--   docker exec -i bolsa_postgres psql -U postgres -f - < database/sql/completo.sql
--
-- Contrasena para todos los usuarios: 123456
-- ============================================

-- Eliminar y recrear base de datos (idempotente)
DROP DATABASE IF EXISTS bolsa_empleo_ai;
CREATE DATABASE bolsa_empleo_ai
    WITH ENCODING 'UTF8';

\c bolsa_empleo_ai;

-- ============================================
-- TABLA: usuarios
-- ============================================
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('estudiante', 'empresa', 'administrador')),
    nombre VARCHAR(150) NOT NULL,
    telefono VARCHAR(20),
    avatar_url TEXT,
    activo BOOLEAN DEFAULT true,
    email_verificado BOOLEAN DEFAULT false,
    ultimo_acceso TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_rol ON usuarios(rol);

-- ============================================
-- TABLA: estudiantes
-- ============================================
CREATE TABLE estudiantes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    numero_documento VARCHAR(30) UNIQUE,
    fecha_nacimiento DATE,
    genero VARCHAR(20),
    direccion TEXT,
    ciudad VARCHAR(100),
    pais VARCHAR(100) DEFAULT 'Ecuador',
    universidad VARCHAR(200),
    facultad VARCHAR(200),
    carrera VARCHAR(200),
    semestre_actual INTEGER CHECK (semestre_actual BETWEEN 1 AND 20),
    promedio DECIMAL(3,2) CHECK (promedio BETWEEN 0 AND 5),
    fecha_graduacion DATE,
    es_egresado BOOLEAN DEFAULT false,
    titulo_profesional VARCHAR(200),
    resumen_perfil TEXT,
    anos_experiencia INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_estudiantes_usuario ON estudiantes(usuario_id);
CREATE INDEX idx_estudiantes_carrera ON estudiantes(carrera);
CREATE INDEX idx_estudiantes_egresado ON estudiantes(es_egresado);

-- ============================================
-- TABLA: empresas
-- ============================================
CREATE TABLE empresas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    razon_social VARCHAR(200) NOT NULL,
    nit VARCHAR(30) UNIQUE,
    sector_industrial VARCHAR(100),
    tamano_empresa VARCHAR(30) CHECK (tamano_empresa IN ('pequeña', 'mediana', 'grande')),
    sitio_web TEXT,
    descripcion TEXT,
    logo_url TEXT,
    direccion TEXT,
    ciudad VARCHAR(100),
    pais VARCHAR(100) DEFAULT 'Ecuador',
    telefono_empresa VARCHAR(20),
    verificada BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_empresas_usuario ON empresas(usuario_id);
CREATE INDEX idx_empresas_sector ON empresas(sector_industrial);

-- ============================================
-- TABLA: habilidades
-- ============================================
CREATE TABLE habilidades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL UNIQUE,
    categoria VARCHAR(30) NOT NULL CHECK (categoria IN ('tecnica', 'blanda', 'herramienta')),
    descripcion TEXT,
    activa BOOLEAN DEFAULT true
);

-- ============================================
-- TABLA: estudiante_habilidades
-- ============================================
CREATE TABLE estudiante_habilidades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    estudiante_id UUID NOT NULL REFERENCES estudiantes(id) ON DELETE CASCADE,
    habilidad_id UUID NOT NULL REFERENCES habilidades(id) ON DELETE CASCADE,
    nivel VARCHAR(20) DEFAULT 'basico' CHECK (nivel IN ('basico', 'intermedio', 'avanzado', 'experto')),
    autoevaluacion INTEGER CHECK (autoevaluacion BETWEEN 1 AND 5),
    UNIQUE(estudiante_id, habilidad_id)
);

CREATE INDEX idx_est_hab_estudiante ON estudiante_habilidades(estudiante_id);

-- ============================================
-- TABLA: intereses_profesionales
-- ============================================
CREATE TABLE intereses_profesionales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    estudiante_id UUID NOT NULL REFERENCES estudiantes(id) ON DELETE CASCADE,
    area_interes VARCHAR(150) NOT NULL,
    tipo VARCHAR(30) CHECK (tipo IN ('area', 'industria', 'rol', 'empresa')),
    UNIQUE(estudiante_id, area_interes)
);

-- ============================================
-- TABLA: vacantes
-- ============================================
CREATE TABLE vacantes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT NOT NULL,
    requisitos TEXT,
    responsabilidades TEXT,
    tipo_contrato VARCHAR(30) CHECK (tipo_contrato IN ('tiempo_completo', 'medio_tiempo', 'pasantia', 'freelance', 'temporal')),
    modalidad VARCHAR(30) CHECK (modalidad IN ('presencial', 'remoto', 'hibrido')),
    ubicacion VARCHAR(200),
    salario_min DECIMAL(12,2),
    salario_max DECIMAL(12,2),
    salario_visble BOOLEAN DEFAULT true,
    experiencia_requerida VARCHAR(30) CHECK (experiencia_requerida IN ('sin_experiencia', 'junior', 'mid', 'senior', 'lead')),
    estudios_requeridos VARCHAR(100),
    carrera_requerida VARCHAR(200),
    estado VARCHAR(20) DEFAULT 'activa' CHECK (estado IN ('activa', 'cerrada', 'pausada', 'expirada')),
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_cierre TIMESTAMP,
    vacantes_disponibles INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_vacantes_empresa ON vacantes(empresa_id);
CREATE INDEX idx_vacantes_estado ON vacantes(estado);
CREATE INDEX idx_vacantes_tipo ON vacantes(tipo_contrato);
CREATE INDEX idx_vacantes_modalidad ON vacantes(modalidad);

-- ============================================
-- TABLA: vacante_habilidades
-- ============================================
CREATE TABLE vacante_habilidades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vacante_id UUID NOT NULL REFERENCES vacantes(id) ON DELETE CASCADE,
    habilidad_id UUID NOT NULL REFERENCES habilidades(id) ON DELETE CASCADE,
    nivel_requerido VARCHAR(20) DEFAULT 'basico' CHECK (nivel_requerido IN ('basico', 'intermedio', 'avanzado', 'experto')),
    obligatoria BOOLEAN DEFAULT true,
    UNIQUE(vacante_id, habilidad_id)
);

-- ============================================
-- TABLA: postulaciones
-- ============================================
CREATE TABLE postulaciones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    estudiante_id UUID NOT NULL REFERENCES estudiantes(id) ON DELETE CASCADE,
    vacante_id UUID NOT NULL REFERENCES vacantes(id) ON DELETE CASCADE,
    estado VARCHAR(30) DEFAULT 'enviada' CHECK (estado IN (
        'enviada', 'en_revision', 'preseleccionado', 'entrevista',
        'seleccionado', 'rechazado', 'retirado'
    )),
    carta_presentacion TEXT,
    cv_url TEXT,
    score_compatibilidad DECIMAL(5,2),
    probabilidad_exito VARCHAR(20),
    fecha_postulacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_respuesta TIMESTAMP,
    notas_empresa TEXT,
    UNIQUE(estudiante_id, vacante_id)
);

CREATE INDEX idx_postulaciones_estudiante ON postulaciones(estudiante_id);
CREATE INDEX idx_postulaciones_vacante ON postulaciones(vacante_id);
CREATE INDEX idx_postulaciones_estado ON postulaciones(estado);

-- ============================================
-- TABLA: entrevistas
-- ============================================
CREATE TABLE entrevistas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    postulacion_id UUID NOT NULL REFERENCES postulaciones(id) ON DELETE CASCADE,
    tipo VARCHAR(30) CHECK (tipo IN ('tecnica', 'rrhh', 'gerencial', 'grupal', 'virtual')),
    fecha_hora TIMESTAMP NOT NULL,
    duracion_minutos INTEGER DEFAULT 60,
    ubicacion TEXT,
    link_virtual TEXT,
    estado VARCHAR(20) DEFAULT 'programada' CHECK (estado IN ('programada', 'completada', 'cancelada', 'reprogramada')),
    evaluacion_empresa TEXT,
    calificacion INTEGER CHECK (calificacion BETWEEN 1 AND 5),
    retroalimentacion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_entrevistas_postulacion ON entrevistas(postulacion_id);

-- ============================================
-- TABLA: cursos_formacion
-- ============================================
CREATE TABLE cursos_formacion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(200) NOT NULL,
    proveedor VARCHAR(150),
    url_curso TEXT,
    duracion_horas INTEGER,
    nivel VARCHAR(30),
    area VARCHAR(100),
    habilidades_vinculadas TEXT[],
    activo BOOLEAN DEFAULT true
);

-- ============================================
-- TABLA: feedback_historial
-- ============================================
CREATE TABLE feedback_historial (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    tipo VARCHAR(30) CHECK (tipo IN ('perfil', 'habilidades', 'carrera', 'postulacion', 'general')),
    titulo VARCHAR(200),
    contenido TEXT NOT NULL,
    prioridad VARCHAR(10) CHECK (prioridad IN ('alta', 'media', 'baja')),
    leido BOOLEAN DEFAULT false,
    aplicado BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_feedback_usuario ON feedback_historial(usuario_id);

-- ============================================
-- TABLA: notificaciones
-- ============================================
CREATE TABLE notificaciones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    titulo VARCHAR(200) NOT NULL,
    mensaje TEXT NOT NULL,
    tipo VARCHAR(30) CHECK (tipo IN ('postulacion', 'recomendacion', 'feedback', 'sistema', 'entrevista')),
    leida BOOLEAN DEFAULT false,
    url_destino TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notificaciones_usuario ON notificaciones(usuario_id);

-- ============================================
-- TABLA: reportes_empleabilidad
-- ============================================
CREATE TABLE reportes_empleabilidad (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    universidad VARCHAR(200),
    carrera VARCHAR(200),
    periodo VARCHAR(20),
    total_egresados INTEGER DEFAULT 0,
    total_empleados INTEGER DEFAULT 0,
    tasa_empleabilidad DECIMAL(5,2),
    salario_promedio DECIMAL(12,2),
    tiempo_promedio_empleo_dias INTEGER,
    top_habilidades JSONB,
    top_empresas JSONB,
    brechas_habilidades JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TRIGGER: Actualizar timestamp automaticamente
-- ============================================
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_usuarios BEFORE UPDATE ON usuarios FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_estudiantes BEFORE UPDATE ON estudiantes FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_empresas BEFORE UPDATE ON empresas FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_vacantes BEFORE UPDATE ON vacantes FOR EACH ROW EXECUTE FUNCTION update_timestamp();
CREATE TRIGGER trigger_update_entrevistas BEFORE UPDATE ON entrevistas FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- ============================================
-- HABILIDADES BASE
-- ============================================
INSERT INTO habilidades (nombre, categoria, descripcion) VALUES
('JavaScript', 'tecnica', 'Lenguaje de programacion para desarrollo web'),
('TypeScript', 'tecnica', 'JavaScript con tipado estatico'),
('Python', 'tecnica', 'Lenguaje de programacion versatil'),
('Java', 'tecnica', 'Lenguaje de programacion orientado a objetos'),
('C#', 'tecnica', 'Lenguaje de programacion de Microsoft'),
('SQL', 'tecnica', 'Lenguaje de consulta de bases de datos'),
('React', 'tecnica', 'Libreria de interfaces web'),
('Node.js', 'tecnica', 'Runtime de JavaScript para backend'),
('HTML/CSS', 'tecnica', 'Marcado y estilos web'),
('Git', 'tecnica', 'Sistema de control de versiones'),
('Docker', 'tecnica', 'Plataforma de contenedores'),
('AWS', 'tecnica', 'Servicios en la nube de Amazon'),
('Machine Learning', 'tecnica', 'Aprendizaje automatico'),
('Power BI', 'tecnica', 'Herramienta de visualizacion de datos'),
('Excel Avanzado', 'tecnica', 'Analisis de datos con Excel'),
('R', 'tecnica', 'Lenguaje de analisis estadistico'),
('Figma', 'tecnica', 'Herramienta de diseno UI/UX'),
('Scrum', 'tecnica', 'Metodologia agil de gestion'),
('Comunicacion', 'blanda', 'Capacidad de transmitir ideas claramente'),
('Trabajo en Equipo', 'blanda', 'Colaboracion efectiva con otros'),
('Liderazgo', 'blanda', 'Capacidad de guiar y motivar equipos'),
('Pensamiento Critico', 'blanda', 'Analisis y evaluacion de informacion'),
('Resolucion de Problemas', 'blanda', 'Enfoque analitico para solucionar retos'),
('Adaptabilidad', 'blanda', 'Capacidad de ajustarse a cambios'),
('Creatividad', 'blanda', 'Generacion de ideas innovadoras'),
('Gestion del Tiempo', 'blanda', 'Organizacion y priorizacion de tareas'),
('Inteligencia Emocional', 'blanda', 'Manejo de emociones propias y ajenas'),
('Negociacion', 'blanda', 'Capacidad de llegar a acuerdos'),
('Microsoft Office', 'herramienta', 'Suite de productividad de Microsoft'),
('Slack', 'herramienta', 'Herramienta de comunicacion empresarial'),
('Jira', 'herramienta', 'Gestion de proyectos'),
('Visual Studio Code', 'herramienta', 'Editor de codigo popular'),
('PostgreSQL', 'herramienta', 'Sistema de gestion de BD relacional'),
('MongoDB', 'herramienta', 'Base de datos NoSQL'),
('TensorFlow', 'herramienta', 'Framework de machine learning'),
('SPSS', 'herramienta', 'Software de analisis estadistico')
ON CONFLICT (nombre) DO NOTHING;

-- ============================================
-- VISTAS UTILES
-- ============================================
CREATE OR REPLACE VIEW vista_empleabilidad_carrera AS
SELECT
    e.carrera,
    e.universidad,
    COUNT(DISTINCT e.id) AS total_egresados,
    COUNT(DISTINCT CASE WHEN p.estado = 'seleccionado' THEN p.estudiante_id END) AS total_empleados,
    ROUND(
        COUNT(DISTINCT CASE WHEN p.estado = 'seleccionado' THEN p.estudiante_id END)::DECIMAL /
        NULLIF(COUNT(DISTINCT e.id), 0) * 100, 2
    ) AS tasa_empleabilidad,
    ROUND(AVG(p.score_compatibilidad), 2) AS promedio_compatibilidad
FROM estudiantes e
LEFT JOIN postulaciones p ON e.id = p.estudiante_id
WHERE e.es_egresado = true
GROUP BY e.carrera, e.universidad;

CREATE OR REPLACE VIEW vista_vacantes_populares AS
SELECT
    v.id,
    v.titulo,
    em.razon_social AS empresa,
    v.tipo_contrato,
    v.modalidad,
    COUNT(p.id) AS total_postulaciones,
    ROUND(AVG(p.score_compatibilidad), 2) AS promedio_compatibilidad
FROM vacantes v
JOIN empresas em ON v.empresa_id = em.id
LEFT JOIN postulaciones p ON v.id = p.vacante_id
WHERE v.estado = 'activa'
GROUP BY v.id, v.titulo, em.razon_social, v.tipo_contrato, v.modalidad
ORDER BY total_postulaciones DESC;

-- ============================================
-- ============================================
-- DATOS DE PRUEBA
-- ============================================
-- ============================================

-- ============================================
-- USUARIOS
-- ============================================

INSERT INTO usuarios (id, email, password_hash, rol, nombre, telefono, activo, email_verificado)
VALUES (
    'a1111111-1111-1111-1111-111111111111',
    'juan@uni.edu.co',
    '$2a$10$pMZ0KB5W0qYdBG8FypfTzON/2XhdGZ06FoOJN1mgqSF/E8UIY3PDm',
    'estudiante', 'Juan Perez Martinez', '+593 99 123 4567', true, true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO usuarios (id, email, password_hash, rol, nombre, telefono, activo, email_verificado)
VALUES (
    'a2222222-2222-2222-2222-222222222222',
    'maria@uni.edu.co',
    '$2a$10$pMZ0KB5W0qYdBG8FypfTzON/2XhdGZ06FoOJN1mgqSF/E8UIY3PDm',
    'estudiante', 'Maria Garcia Lopez', '+593 98 234 5678', true, true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO usuarios (id, email, password_hash, rol, nombre, telefono, activo, email_verificado)
VALUES (
    'a3333333-3333-3333-3333-333333333333',
    'carlos@uni.edu.co',
    '$2a$10$pMZ0KB5W0qYdBG8FypfTzON/2XhdGZ06FoOJN1mgqSF/E8UIY3PDm',
    'estudiante', 'Carlos Rodriguez Suarez', '+593 97 345 6789', true, true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO usuarios (id, email, password_hash, rol, nombre, telefono, activo, email_verificado)
VALUES (
    'b1111111-1111-1111-1111-111111111111',
    'rrhh@techcorp.com',
    '$2a$10$pMZ0KB5W0qYdBG8FypfTzON/2XhdGZ06FoOJN1mgqSF/E8UIY3PDm',
    'empresa', 'TechCorp S.A.', '+593 4 555 1234', true, true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO usuarios (id, email, password_hash, rol, nombre, telefono, activo, email_verificado)
VALUES (
    'b2222222-2222-2222-2222-222222222222',
    'talento@innovatesoft.com',
    '$2a$10$pMZ0KB5W0qYdBG8FypfTzON/2XhdGZ06FoOJN1mgqSF/E8UIY3PDm',
    'empresa', 'InnovateSoft Ecuador', '+593 2 555 5678', true, true
) ON CONFLICT (id) DO NOTHING;

INSERT INTO usuarios (id, email, password_hash, rol, nombre, telefono, activo, email_verificado)
VALUES (
    'c1111111-1111-1111-1111-111111111111',
    'admin@uni.edu.co',
    '$2a$10$pMZ0KB5W0qYdBG8FypfTzON/2XhdGZ06FoOJN1mgqSF/E8UIY3PDm',
    'administrador', 'Administrador Sistema', '+593 99 555 0000', true, true
) ON CONFLICT (id) DO NOTHING;

-- ============================================
-- PERFILES ESTUDIANTES
-- ============================================

INSERT INTO estudiantes (id, usuario_id, numero_documento, fecha_nacimiento, genero, direccion, ciudad, pais, universidad, facultad, carrera, semestre_actual, promedio, es_egresado, anos_experiencia, resumen_perfil)
VALUES ('e1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', '1032456789', '2002-05-15', 'masculino', 'Av. 9 de Octubre y Colón', 'Guayaquil', 'Ecuador', 'Universidad Católica de Santiago de Guayaquil', 'Facultad de Ingenieria', 'Ingenieria de Sistemas', 8, 4.20, false, 1, 'Estudiante de ingenieria de sistemas con interes en desarrollo web y IA.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO estudiantes (id, usuario_id, numero_documento, fecha_nacimiento, genero, direccion, ciudad, pais, universidad, facultad, carrera, semestre_actual, promedio, es_egresado, anos_experiencia, resumen_perfil)
VALUES ('e2222222-2222-2222-2222-222222222222', 'a2222222-2222-2222-2222-222222222222', '1045678901', '2001-08-22', 'femenino', 'Av. Amazonas y Naciones Unidas', 'Quito', 'Ecuador', 'Universidad Central del Ecuador', 'Facultad de Ingenieria', 'Ingenieria Industrial', 6, 4.50, false, 0, 'Estudiante de ingenieria industrial con enfoque en analisis de datos.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO estudiantes (id, usuario_id, numero_documento, fecha_nacimiento, genero, direccion, ciudad, pais, universidad, facultad, carrera, semestre_actual, promedio, fecha_graduacion, es_egresado, anos_experiencia, titulo_profesional, resumen_perfil)
VALUES ('e3333333-3333-3333-3333-333333333333', 'a3333333-3333-3333-3333-333333333333', '1056789012', '2000-03-10', 'masculino', 'Av. Solano y Borrero', 'Cuenca', 'Ecuador', 'Universidad de Cuenca', 'Facultad de Ingenieria', 'Ingenieria de Sistemas', NULL, 4.00, '2023-12-15', true, 2, 'Ingeniero de Sistemas', 'Egresado con experiencia en desarrollo backend y bases de datos.')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- PERFILES EMPRESAS
-- ============================================

INSERT INTO empresas (id, usuario_id, razon_social, nit, sector_industrial, tamano_empresa, sitio_web, descripcion, ciudad, pais, telefono_empresa, verificada)
VALUES ('f1111111-1111-1111-1111-111111111111', 'b1111111-1111-1111-1111-111111111111', 'TechCorp S.A.S', '0991234567001', 'Tecnologia', 'grande', 'https://techcorp.com', 'Empresa lider en desarrollo de software empresarial.', 'Guayaquil', 'Ecuador', '+593 4 555 1234', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO empresas (id, usuario_id, razon_social, nit, sector_industrial, tamano_empresa, sitio_web, descripcion, ciudad, pais, telefono_empresa, verificada)
VALUES ('f2222222-2222-2222-2222-222222222222', 'b2222222-2222-2222-2222-222222222222', 'InnovateSoft Ecuador Cia. Ltda.', '1791234567001', 'Tecnologia', 'mediana', 'https://innovatesoft.com', 'Startup de tecnologia enfocada en IA y transformacion digital.', 'Quito', 'Ecuador', '+593 2 555 5678', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- HABILIDADES DE ESTUDIANTES
-- ============================================

-- Juan: JavaScript, TypeScript, Python, React, Node.js, SQL, Git, Trabajo en Equipo, Resolucion de Problemas
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'JavaScript' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'basico', 3 FROM habilidades WHERE nombre = 'TypeScript' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'basico', 3 FROM habilidades WHERE nombre = 'Python' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'React' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Node.js' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'basico', 3 FROM habilidades WHERE nombre = 'SQL' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Git' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Trabajo en Equipo' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e1111111-1111-1111-1111-111111111111', id, 'basico', 3 FROM habilidades WHERE nombre = 'Resolucion de Problemas' ON CONFLICT DO NOTHING;

-- Maria: Python, Excel Avanzado, Power BI, SQL, Pensamiento Critico, Comunicacion, Gestion del Tiempo
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Python' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'basico', 3 FROM habilidades WHERE nombre = 'Excel Avanzado' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Power BI' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'basico', 3 FROM habilidades WHERE nombre = 'SQL' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Pensamiento Critico' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Comunicacion' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e2222222-2222-2222-2222-222222222222', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Gestion del Tiempo' ON CONFLICT DO NOTHING;

-- Carlos: JavaScript, TypeScript, Node.js, SQL, PostgreSQL, MongoDB, Docker, Resolucion de Problemas, Trabajo en Equipo
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'avanzado', 5 FROM habilidades WHERE nombre = 'JavaScript' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'TypeScript' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'avanzado', 5 FROM habilidades WHERE nombre = 'Node.js' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'avanzado', 5 FROM habilidades WHERE nombre = 'SQL' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'PostgreSQL' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'MongoDB' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'basico', 3 FROM habilidades WHERE nombre = 'Docker' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'avanzado', 5 FROM habilidades WHERE nombre = 'Resolucion de Problemas' ON CONFLICT DO NOTHING;
INSERT INTO estudiante_habilidades (estudiante_id, habilidad_id, nivel, autoevaluacion) SELECT 'e3333333-3333-3333-3333-333333333333', id, 'intermedio', 4 FROM habilidades WHERE nombre = 'Trabajo en Equipo' ON CONFLICT DO NOTHING;

-- ============================================
-- INTERESES PROFESIONALES
-- ============================================

INSERT INTO intereses_profesionales (estudiante_id, area_interes, tipo) VALUES
('e1111111-1111-1111-1111-111111111111', 'Desarrollo Web', 'area'),
('e1111111-1111-1111-1111-111111111111', 'Inteligencia Artificial', 'area'),
('e1111111-1111-1111-1111-111111111111', 'Startups', 'industria'),
('e1111111-1111-1111-1111-111111111111', 'Desarrollador Full Stack', 'rol')
ON CONFLICT DO NOTHING;

INSERT INTO intereses_profesionales (estudiante_id, area_interes, tipo) VALUES
('e2222222-2222-2222-2222-222222222222', 'Analisis de Datos', 'area'),
('e2222222-2222-2222-2222-222222222222', 'Optimizacion de Procesos', 'area'),
('e2222222-2222-2222-2222-222222222222', 'Consultoria', 'industria'),
('e2222222-2222-2222-2222-222222222222', 'Analista Industrial', 'rol')
ON CONFLICT DO NOTHING;

INSERT INTO intereses_profesionales (estudiante_id, area_interes, tipo) VALUES
('e3333333-3333-3333-3333-333333333333', 'Backend Development', 'area'),
('e3333333-3333-3333-3333-333333333333', 'Bases de Datos', 'area'),
('e3333333-3333-3333-3333-333333333333', 'Tecnologia', 'industria'),
('e3333333-3333-3333-3333-333333333333', 'Desarrollador Backend Senior', 'rol')
ON CONFLICT DO NOTHING;

-- ============================================
-- VACANTES
-- ============================================

INSERT INTO vacantes (id, empresa_id, titulo, descripcion, requisitos, responsabilidades, tipo_contrato, modalidad, ubicacion, salario_min, salario_max, salario_visble, experiencia_requerida, carrera_requerida, estado, vacantes_disponibles)
VALUES ('d1111111-1111-1111-1111-111111111111', 'f1111111-1111-1111-1111-111111111111', 'Desarrollador Frontend Junior', 'Buscamos desarrollador frontend junior con conocimientos en React y JavaScript.', 'Estudiantes o egresados de Ingenieria de Sistemas. Conocimientos en HTML, CSS, JavaScript y React.', 'Desarrollo de componentes UI, integracion de APIs REST, pruebas unitarias.', 'tiempo_completo', 'hibrido', 'Guayaquil, Ecuador', 500, 800, true, 'junior', 'Ingenieria de Sistemas', 'activa', 2)
ON CONFLICT (id) DO NOTHING;

INSERT INTO vacantes (id, empresa_id, titulo, descripcion, requisitos, responsabilidades, tipo_contrato, modalidad, ubicacion, salario_min, salario_max, salario_visble, experiencia_requerida, carrera_requerida, estado, vacantes_disponibles)
VALUES ('d2222222-2222-2222-2222-222222222222', 'f1111111-1111-1111-1111-111111111111', 'Desarrollador Backend Mid-Level', 'Se requiere desarrollador backend con experiencia en Node.js y bases de datos.', '2+ anos de experiencia con Node.js. Manejo de PostgreSQL y MongoDB. Docker.', 'Diseno de APIs, optimizacion de consultas, microservicios.', 'tiempo_completo', 'presencial', 'Guayaquil, Ecuador', 800, 1200, true, 'mid', 'Ingenieria de Sistemas', 'activa', 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO vacantes (id, empresa_id, titulo, descripcion, requisitos, responsabilidades, tipo_contrato, modalidad, ubicacion, salario_min, salario_max, salario_visble, experiencia_requerida, carrera_requerida, estado, vacantes_disponibles)
VALUES ('d3333333-3333-3333-3333-333333333333', 'f2222222-2222-2222-2222-222222222222', 'Analista de Datos Junior', 'Unete a nuestro equipo de datos para analizar informes de negocio.', 'Egresado de Ingenieria Industrial o afines. SQL, Excel avanzado, Power BI.', 'Limpieza y analisis de datos, reportes automatizados.', 'tiempo_completo', 'remoto', 'Quito, Ecuador', 600, 900, true, 'sin_experiencia', 'Ingenieria Industrial', 'activa', 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO vacantes (id, empresa_id, titulo, descripcion, requisitos, responsabilidades, tipo_contrato, modalidad, ubicacion, salario_min, salario_max, salario_visble, experiencia_requerida, carrera_requerida, estado, vacantes_disponibles)
VALUES ('d4444444-4444-4444-4444-444444444444', 'f2222222-2222-2222-2222-222222222222', 'Pasantia en Inteligencia Artificial', 'Programa de pasantia de 6 meses en ML y PLN.', 'Estudiante activo de Ingenieria de Sistemas, minimo semestre 7. Python.', 'Asistencia en proyectos de ML, preparacion de datos, pruebas de modelos.', 'pasantia', 'hibrido', 'Quito, Ecuador', 400, 500, true, 'sin_experiencia', 'Ingenieria de Sistemas', 'activa', 2)
ON CONFLICT (id) DO NOTHING;

INSERT INTO vacantes (id, empresa_id, titulo, descripcion, requisitos, responsabilidades, tipo_contrato, modalidad, ubicacion, salario_min, salario_max, salario_visble, experiencia_requerida, carrera_requerida, estado, vacantes_disponibles)
VALUES ('d5555555-5555-5555-5555-555555555555', 'f1111111-1111-1111-1111-111111111111', 'Tecnico de Soporte TI', 'Buscamos tecnico de soporte para asistencia a usuarios.', 'Tecnico en sistemas. Redes, SO, hardware/software.', 'Soporte a usuarios, mantenimiento de equipos, gestion de incidencias.', 'tiempo_completo', 'presencial', 'Guayaquil, Ecuador', 450, 650, true, 'sin_experiencia', 'Tecnologia en Sistemas', 'activa', 1)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- POSTULACIONES
-- ============================================

INSERT INTO postulaciones (estudiante_id, vacante_id, estado, carta_presentacion, score_compatibilidad, probabilidad_exito)
VALUES ('e1111111-1111-1111-1111-111111111111', 'd1111111-1111-1111-1111-111111111111', 'enviada', 'Soy estudiante de ingenieria de sistemas con experiencia en React y JavaScript.', 85.50, 'alta')
ON CONFLICT DO NOTHING;

INSERT INTO postulaciones (estudiante_id, vacante_id, estado, carta_presentacion, score_compatibilidad, probabilidad_exito)
VALUES ('e1111111-1111-1111-1111-111111111111', 'd2222222-2222-2222-2222-222222222222', 'en_revision', 'Tengo experiencia basica en Node.js y bases de datos.', 62.30, 'media')
ON CONFLICT DO NOTHING;

INSERT INTO postulaciones (estudiante_id, vacante_id, estado, carta_presentacion, score_compatibilidad, probabilidad_exito)
VALUES ('e2222222-2222-2222-2222-222222222222', 'd3333333-3333-3333-3333-333333333333', 'preseleccionado', 'Mi perfil industrial y mis habilidades en analisis de datos me hacen ideal.', 91.20, 'alta')
ON CONFLICT DO NOTHING;

INSERT INTO postulaciones (estudiante_id, vacante_id, estado, carta_presentacion, score_compatibilidad, probabilidad_exito)
VALUES ('e3333333-3333-3333-3333-333333333333', 'd2222222-2222-2222-2222-222222222222', 'entrevista', 'Soy egresado con 2 anos de experiencia en backend. Domino Node.js, PostgreSQL y MongoDB.', 93.80, 'alta')
ON CONFLICT DO NOTHING;

INSERT INTO postulaciones (estudiante_id, vacante_id, estado, carta_presentacion, score_compatibilidad, probabilidad_exito)
VALUES ('e3333333-3333-3333-3333-333333333333', 'd1111111-1111-1111-1111-111111111111', 'seleccionado', 'Aunque mi perfil es backend, tengo conocimientos solidos en frontend.', 78.40, 'media-alta')
ON CONFLICT DO NOTHING;

-- ============================================
-- ENTREVISTAS
-- ============================================

INSERT INTO entrevistas (postulacion_id, tipo, fecha_hora, duracion_minutos, ubicacion, link_virtual, estado)
VALUES (
    (SELECT id FROM postulaciones WHERE estudiante_id = 'e3333333-3333-3333-3333-333333333333' AND vacante_id = 'd2222222-2222-2222-2222-222222222222'),
    'tecnica', CURRENT_TIMESTAMP + INTERVAL '3 days', 60, 'Oficinas TechCorp, Piso 5, Guayaquil', NULL, 'programada'
)
ON CONFLICT DO NOTHING;

-- ============================================
-- RESUMEN
-- ============================================
-- Usuarios: 6 (3 estudiantes, 2 empresas, 1 admin)
-- Contrasena para todos: 123456
-- Habilidades: 36 pre-cargadas
-- Perfiles estudiante: 3
-- Perfiles empresa: 2
-- Vacantes: 5 activas
-- Postulaciones: 5 (diferentes estados)
-- Entrevistas: 1 programada
-- ============================================

SELECT '========================================' AS linea;
SELECT '   BASE DE DATOS CREADA EXITOSAMENTE' AS resultado;
SELECT '========================================' AS linea;
SELECT email, rol, nombre FROM usuarios ORDER BY rol;
