-- =====================================================
-- SCRIPT: LIMPIAR Y REPOBLAR Categorías y Habilidades
-- Base de datos: interskill
-- IMPORTANTE: Este script BORRA todos los datos existentes
-- =====================================================

USE interskill;

-- =====================================================
-- LIMPIAR DATOS EXISTENTES
-- =====================================================

-- Desactivar safe mode temporalmente
SET SQL_SAFE_UPDATES = 0;
SET FOREIGN_KEY_CHECKS = 0;

-- Eliminar datos de tablas relacionadas primero
DELETE FROM Usuario_Habilidad;
DELETE FROM ofertas_publicas WHERE id_habilidad IS NOT NULL;

-- Eliminar habilidades y categorías
DELETE FROM Habilidades;
DELETE FROM Categorias;

-- Reiniciar los auto_increment
ALTER TABLE Categorias AUTO_INCREMENT = 1;
ALTER TABLE Habilidades AUTO_INCREMENT = 1;

-- Reactivar safe mode
SET FOREIGN_KEY_CHECKS = 1;
SET SQL_SAFE_UPDATES = 1;

SELECT '✅ Datos anteriores eliminados exitosamente' AS Status;

-- =====================================================
-- INSERTAR CATEGORÍAS
-- =====================================================

INSERT INTO Categorias (nombre_categoria) VALUES
('Tecnología e Informática'),
('Diseño Gráfico y Multimedia'),
('Idiomas'),
('Música y Arte'),
('Cocina y Gastronomía'),
('Deportes y Fitness'),
('Manualidades y Artesanías'),
('Educación y Tutoría'),
('Negocios y Emprendimiento'),
('Salud y Bienestar'),
('Fotografía y Video'),
('Escritura y Redacción'),
('Marketing Digital'),
('Construcción y Reparaciones'),
('Belleza y Cuidado Personal'),
('Mecánica y Automotriz'),
('Jardinería y Paisajismo'),
('Moda y Costura'),
('Electrónica y Robótica'),
('Hogar y Decoración');

SELECT '✅ Categorías insertadas exitosamente' AS Status;

-- =====================================================
-- INSERTAR HABILIDADES
-- =====================================================

-- TECNOLOGÍA E INFORMÁTICA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Programación en Python', 1, 'Desarrollo de aplicaciones y scripts con Python'),
('Desarrollo Web (HTML/CSS/JS)', 1, 'Creación de sitios web responsivos'),
('Desarrollo con React', 1, 'Desarrollo de aplicaciones web con React.js'),
('Backend con Node.js', 1, 'Desarrollo de servidores y APIs con Node.js'),
('Bases de Datos SQL', 1, 'Diseño y gestión de bases de datos relacionales'),
('Administración de Sistemas Linux', 1, 'Configuración y mantenimiento de servidores Linux'),
('Desarrollo de Apps Móviles', 1, 'Creación de aplicaciones para iOS y Android'),
('Ciberseguridad Básica', 1, 'Conceptos de seguridad informática y protección de datos'),
('Excel Avanzado', 1, 'Fórmulas, tablas dinámicas y macros'),
('WordPress', 1, 'Creación y gestión de sitios web con WordPress');

-- DISEÑO GRÁFICO Y MULTIMEDIA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Adobe Photoshop', 2, 'Edición y retoque de imágenes profesional'),
('Adobe Illustrator', 2, 'Diseño vectorial y creación de logos'),
('Diseño UI/UX', 2, 'Diseño de interfaces de usuario y experiencia'),
('Edición de Video', 2, 'Montaje y edición de videos profesionales'),
('Diseño 3D', 2, 'Modelado y animación 3D'),
('Ilustración Digital', 2, 'Dibujo digital profesional'),
('Animación 2D', 2, 'Creación de animaciones dibujadas'),
('Canva', 2, 'Diseño gráfico intuitivo para redes sociales'),
('Figma', 2, 'Diseño colaborativo de interfaces'),
('Edición de Audio', 2, 'Edición de podcasts y música');

-- IDIOMAS
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Inglés', 3, 'Enseñanza o práctica de inglés (todos los niveles)'),
('Español', 3, 'Enseñanza de español como lengua extranjera'),
('Francés', 3, 'Clases de francés básico a avanzado'),
('Alemán', 3, 'Enseñanza de alemán'),
('Italiano', 3, 'Clases de italiano'),
('Portugués', 3, 'Enseñanza de portugués'),
('Chino Mandarín', 3, 'Clases de chino mandarín'),
('Japonés', 3, 'Enseñanza de japonés'),
('Traducción', 3, 'Servicios de traducción profesional'),
('Preparación TOEFL/IELTS', 3,  'Preparación para exámenes de certificación');

-- MÚSICA Y ARTE
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Guitarra', 4, 'Clases de guitarra acústica o eléctrica'),
('Piano', 4, 'Enseñanza de piano clásico o moderno'),
('Canto', 4, 'Técnica vocal y entrenamiento de voz'),
('Batería', 4, 'Clases de batería y percusión'),
('Violín', 4, 'Enseñanza de violín'),
('Producción Musical', 4, 'Creación de música digital'),
('Pintura', 4, 'Técnicas de pintura artística'),
('Dibujo', 4, 'Dibujo a lápiz y técnicas'),
('Escultura', 4, 'Modelado en diversos materiales'),
('Danza', 4, 'Clases de baile variadas');

-- COCINA Y GASTRONOMÍA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Cocina Internacional', 5, 'Platos de diversas culturas'),
('Repostería', 5, 'Postres, pasteles y dulces'),
('Panadería', 5, 'Elaboración de pan artesanal'),
('Cocina Vegana', 5, 'Recetas sin productos animales'),
('Cocina Saludable', 5, 'Comida nutritiva y balanceada'),
('Coctelería', 5, 'Preparación de cócteles'),
('Barista', 5, 'Preparación de café profesional'),
('Decoración de Tortas', 5, 'Fondant y decoración creativa'),
('Cocina Mexicana', 5, 'Platillos tradicionales mexicanos'),
('BBQ y Asados', 5, 'Técnicas de parrilla');

-- DEPORTES Y FITNESS
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Entrenamiento Personal', 6, 'Rutinas personalizadas'),
('Yoga', 6, 'Clases de yoga variadas'),
('Pilates', 6, 'Fortalecimiento core'),
('CrossFit', 6, 'Entrenamiento funcional'),
('Running', 6, 'Técnica de carrera'),
('Natación', 6, 'Clases de natación'),
('Artes Marciales', 6, 'Diversas disciplinas'),
('Boxeo', 6, 'Técnicas de boxeo'),
('Fútbol', 6, 'Entrenamiento futbolístico'),
('Nutrición Deportiva', 6, 'Planes alimenticios');

-- MANUALIDADES Y ARTESANÍAS
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Tejido Crochet', 7, 'Tejido a gancho'),
('Tejido Dos Agujas', 7, 'Tejido con palillos'),
('Bisutería', 7, 'Joyería artesanal'),
('Carpintería', 7, 'Trabajos en madera'),
('Cerámica', 7, 'Modelado y decoración'),
('Macramé', 7, 'Tejido decorativo'),
('Velas Artesanales', 7, 'Fabricación de velas'),
('Jabones Artesanales', 7, 'Elaboración de jabones'),
('Bordado', 7, 'Bordado a mano'),
('Resina Epoxi', 7, 'Accesorios con resina');

-- EDUCACIÓN Y TUTORÍA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Matemáticas', 8, 'Tutoría de matemáticas'),
('Física', 8, 'Clases de física'),
('Química', 8, 'Tutoría de química'),
('Biología', 8, 'Clases de biología'),
('Historia', 8, 'Enseñanza de historia'),
('Literatura', 8, 'Análisis literario'),
('Inglés Escolar', 8, 'Refuerzo de inglés'),
('Preparación de Exámenes', 8, 'Apoyo académico'),
('Educación Infantil', 8, 'Enseñanza preescolar'),
('Técnicas de Estudio', 8, 'Métodos de aprendizaje');

-- NEGOCIOS Y EMPRENDIMIENTO
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Contabilidad Básica', 9, 'Conceptos contables'),
('Plan de Negocios', 9, 'Creación de planes'),
('Marketing', 9, 'Estrategias de marketing'),
('Ventas', 9, 'Técnicas de venta'),
('Administración', 9, 'Gestión empresarial'),
('E-commerce', 9, 'Tiendas online'),
('Emprendimiento', 9, 'Mentoría emprendedora'),
('Gestión de Proyectos', 9, 'Metodologías ágiles'),
('Finanzas Personales', 9, 'Ahorro e inversión'),
('Liderazgo', 9, 'Habilidades de liderazgo');

-- SALUD Y BIENESTAR
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Masajes Terapéuticos', 10, 'Masajes de relajación'),
('Reiki', 10, 'Sanación energética'),
('Meditación', 10, 'Técnicas mindfulness'),
('Tarot', 10, 'Lectura de cartas'),
('Aromaterapia', 10, 'Aceites esenciales'),
('Coaching de Vida', 10, 'Desarrollo personal'),
('Primeros Auxilios', 10, 'RCP y emergencias'),
('Fisioterapia', 10, 'Rehabilitación física'),
('Nutrición', 10, 'Planes nutricionales'),
('Psicología', 10, 'Orientación psicológica');

-- Continuar con las demás categorías (11-20) con 10 habilidades cada una...
-- Por brevedad, agregando solo las más importantes

-- FOTOGRAFÍA Y VIDEO
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Fotografía Digital', 11, 'Fotografía con DSLR'),
('Fotografía de Retrato', 11, 'Retratos profesionales'),
('Edición Lightroom', 11, 'Edición de fotos'),
('Producción de Video', 11, 'Producción audiovisual'),
('YouTube', 11, 'Contenido para YouTube');

-- ESCRITURA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Redacción Creativa', 12, 'Escritura de cuentos'),
('Copywriting', 12, 'Redacción publicitaria'),
('Corrección de Estilo', 12, 'Revisión de textos'),
('Guionismo', 12, 'Escritura de guiones'),
('SEO Writing', 12, 'Redacción optimizada');

-- MARKETING DIGITAL
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('SEO', 13, 'Optimización para buscadores'),
('Google Ads', 13, 'Publicidad en Google'),
('Redes Sociales', 13, 'Gestión de social media'),
('Facebook Ads', 13, 'Publicidad en Facebook'),
('Community Manager', 13, 'Gestión de comunidades');

-- CONSTRUCCIÓN
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Plomería', 14, 'Instalación y reparación'),
('Electricidad', 14, 'Instalaciones eléctricas'),
('Albañilería', 14, 'Construcción y remodelación'),
('Pintura', 14, 'Pintura de interiores'),
('Carpintería', 14, 'Estructuras de madera');

-- BELLEZA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Peluquería', 15, 'Corte y peinado'),
('Barbería', 15, 'Cortes y barba'),
('Manicure', 15, 'Cuidado de uñas'),
('Maquillaje', 15, 'Maquillaje profesional'),
('Tratamientos Faciales', 15, 'Cuidado de piel');

-- MECÁNICA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Mecánica Automotriz', 16, 'Reparación de vehículos'),
('Mecánica de Motos', 16, 'Mantenimiento de motos'),
('Latonería', 16, 'Reparación de carrocería'),
('Electricidad Automotriz', 16, 'Sistema eléctrico'),
('Detallado de Autos', 16, 'Limpieza profunda');

-- JARDINERÍA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Diseño de Jardines', 17, 'Planificación de espacios'),
('Jardinería Ornamental', 17, 'Mantenimiento jardines'),
('Huertos Urbanos', 17, 'Cultivo de vegetales'),
('Poda de Árboles', 17, 'Poda ornamental'),
('Sistemas de Riego', 17, 'Riego automático');

-- MODA Y COSTURA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Costura Básica', 18, 'Confección de ropa'),
('Patronaje', 18, 'Diseño de patrones'),
('Diseño de Moda', 18, 'Creación de colecciones'),
('Reparación de Ropa', 18, 'Arreglos y ajustes'),
('Asesoría de Imagen', 18, 'Personal shopper');

-- ELECTRÓNICA
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Arduino', 19, 'Programación de microcontroladores'),
('Raspberry Pi', 19, 'Proyectos con mini PC'),
('Robótica', 19, 'Enseñanza de robótica'),
('Impresión 3D', 19, 'Diseño e impresión'),
('Reparación de Celulares', 19, 'Mantenimiento smartphones');

-- HOGAR Y DECORACIÓN
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Decoración de Interiores', 20, 'Diseño de espacios'),
('Organización del Hogar', 20, 'Marie Kondo'),
('Feng Shui', 20, 'Armonización de espacios'),
('Restauración de Muebles', 20, 'Muebles antiguos'),
('DIY Decoración', 20, 'Proyectos caseros');

-- =====================================================
-- VERIFICAR INSERCIÓN
-- =====================================================

SELECT 
    COUNT(*) as total_categorias,
    (SELECT COUNT(*) FROM Habilidades) as total_habilidades
FROM Categorias;

SELECT 
    c.nombre_categoria,
    COUNT(h.id_habilidad) as cantidad_habilidades
FROM Categorias c
LEFT JOIN Habilidades h ON c.id_categoria = h.id_categoria
GROUP BY c.id_categoria, c.nombre_categoria
ORDER BY c.id_categoria;

SELECT '✅ Base de datos poblada exitosamente!' AS Resultado;
