-- =====================================================
-- SCRIPT: POBLAR Categorías y Habilidades - VERSIÓN FINAL
-- Base de datos: interskill
-- Usa TRUNCATE para limpiar completamente las tablas
-- =====================================================

USE interskill;

-- =====================================================
-- LIMPIAR DATOS EXISTENTES CON TRUNCATE
-- =====================================================

SET SQL_SAFE_UPDATES = 0;
SET FOREIGN_KEY_CHECKS = 0;

-- TRUNCATE es más efectivo que DELETE
TRUNCATE TABLE Usuario_Habilidad;
TRUNCATE TABLE Habilidades;
TRUNCATE TABLE Categorias;

SET FOREIGN_KEY_CHECKS = 1;
SET SQL_SAFE_UPDATES = 1;

SELECT '✅ Tablas limpiadas exitosamente' AS Status;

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

SELECT '✅ 20 Categorías insertadas' AS Status;

-- =====================================================
-- INSERTAR HABILIDADES (Nombres únicos)
-- =====================================================

-- TECNOLOGÍA E INFORMÁTICA (id=1)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Python', 1, 'Programación con Python'),
('HTML/CSS/JS', 1, 'Desarrollo Web Frontend'),
('React', 1, 'Framework JavaScript'),
('Node.js', 1, 'Backend JavaScript'),
('SQL', 1, 'Bases de datos'),
('Linux', 1, 'Administración de servidores'),
('Apps Móviles', 1, 'iOS y Android'),
('Ciberseguridad', 1, 'Seguridad informática'),
('Excel Avanzado', 1, 'Hojas de cálculo'),
('WordPress', 1, 'CMS popular');

-- DISEÑO GRÁFICO (id=2)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Photoshop', 2, 'Edición de imágenes'),
('Illustrator', 2, 'Diseño vectorial'),
('UI/UX Design', 2, 'Diseño de interfaces'),
('Edición de Video', 2, 'Premiere, Final Cut'),
('Diseño 3D', 2, 'Blender, Maya'),
('Ilustración Digital', 2, 'Dibujo digital'),
('Animación 2D', 2, 'Animación tradicional'),
('Canva', 2, 'Diseño simplificado'),
('Figma', 2, 'Diseño colaborativo'),
('Edición de Audio', 2, 'Audacity, Pro Tools');

-- IDIOMAS (id=3)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Inglés', 3, 'English teaching'),
('Español para Extranjeros', 3, 'Spanish as foreign language'),
('Francés', 3, 'Français'),
('Alemán', 3, 'Deutsch'),
('Italiano', 3, 'Italiano'),
('Portugués', 3, 'Português'),
('Chino Mandarín', 3, '中文'),
('Japonés', 3, '日本語'),
('Traducción', 3, 'Servicios de traducción'),
('TOEFL/IELTS', 3, 'Preparación exámenes');

-- MÚSICA Y ARTE (id=4)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Guitarra', 4, 'Acústica y eléctrica'),
('Piano', 4, 'Clásico y moderno'),
('Canto', 4, 'Técnica vocal'),
('Batería', 4, 'Percusión'),
('Violín', 4, 'Instrumento de cuerda'),
('Producción Musical', 4, 'DAW, mezcla'),
('Pintura Artística', 4, 'Óleo, acrílico'),
('Dibujo Artístico', 4, 'Lápiz, carboncillo'),
('Escultura', 4, 'Modelado'),
('Danza', 4, 'Ballet, contemporáneo');

-- COCINA (id=5)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Cocina Internacional', 5, 'Platos del mundo'),
('Repostería', 5, 'Pasteles y postres'),
('Panadería Artesanal', 5, 'Pan casero'),
('Cocina Vegana', 5, 'Plant-based'),
('Cocina Saludable', 5, 'Nutrición'),
('Coctelería', 5, 'Mixología'),
('Barista', 5, 'Café especializado'),
('Decoración de Tortas', 5, 'Fondant, glaseados'),
('Cocina Mexicana', 5, 'Platillos tradicionales'),
('Parrilladas y BBQ', 5, 'Asados');

-- DEPORTES Y FITNESS (id=6)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Personal Trainer', 6, 'Entrenamiento personalizado'),
('Yoga', 6, 'Hatha, Vinyasa'),
('Pilates', 6, 'Fortalecimiento'),
('CrossFit', 6, 'Alta intensidad'),
('Running Coach', 6, 'Técnica de carrera'),
('Natación', 6, 'Swimming'),
('Artes Marciales', 6, 'Karate, Taekwondo'),
('Boxeo', 6, 'Box training'),
('Fútbol', 6, 'Soccer training'),
('Nutrición Deportiva', 6, 'Dietas deportivas');

-- MANUALIDADES (id=7)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Crochet', 7, 'Tejido a gancho'),
('Tejido Dos Agujas', 7, 'Knitting'),
('Bisutería', 7, 'Joyería artesanal'),
('Carpintería Decorativa', 7, 'Trabajos en madera'),
('Cerámica', 7, 'Alfarería'),
('Macramé', 7, 'Nudos decorativos'),
('Velas Artesanales', 7, 'Candle making'),
('Jabones Naturales', 7, 'Soap making'),
('Bordado', 7, 'Embroidery'),
('Resina Epoxi', 7, 'Resin art');

-- EDUCACIÓN (id=8)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Matemáticas', 8, 'Álgebra, cálculo'),
('Física', 8, 'Mecánica, termodinámica'),
('Química', 8, 'Orgánica, inorgánica'),
('Biología', 8, 'Ciencias naturales'),
('Historia', 8, 'Historia universal'),
('Literatura', 8, 'Análisis literario'),
('Inglés Escolar', 8, 'Apoyo académico'),
('Preparación Exámenes', 8, 'Study coaching'),
('Educación Infantil', 8, 'Preescolar'),
('Técnicas de Estudio', 8, 'Métodos de aprendizaje');

-- NEGOCIOS (id=9)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Contabilidad', 9, 'Finanzas básicas'),
('Business Plan', 9, 'Planes de negocio'),
('Marketing Estratégico', 9, 'Estrategia comercial'),
('Ventas', 9, 'Sales techniques'),
('Administración', 9, 'Gestión empresarial'),
('E-commerce', 9, 'Tiendas online'),
('Emprendimiento', 9, 'Startup mentoring'),
('Project Management', 9, 'Scrum, Agile'),
('Finanzas Personales', 9, 'Ahorro e inversión'),
('Liderazgo', 9, 'Leadership skills');

-- SALUD Y BIENESTAR (id=10)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Masajes Terapéuticos', 10, 'Relajación muscular'),
('Reiki', 10, 'Energía sanadora'),
('Meditación', 10, 'Mindfulness'),
('Lectura de Tarot', 10, 'Tarot reading'),
('Aromaterapia', 10, 'Aceites esenciales'),
('Life Coaching', 10, 'Coaching personal'),
('Primeros Auxilios', 10, 'RCP, emergencias'),
('Fisioterapia', 10, 'Rehabilitación'),
('Nutrición', 10, 'Planes nutricionales'),
('Counseling', 10, 'Orientación');

-- FOTOGRAFÍA (id=11)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Fotografía Digital', 11, 'DSLR, mirrorless'),
('Fotografía de Retrato', 11, 'Portrait photography'),
('Lightroom', 11, 'Edición fotográfica'),
('Videografía', 11, 'Producción de video'),
('YouTube Creator', 11, 'Contenido para YT'),
('Fotografía de Eventos', 11, 'Bodas, fiestas'),
('Fotografía de Producto', 11, 'E-commerce photos'),
('Drone Photography', 11, 'Fotografía aérea'),
('Street Photography', 11, 'Fotografía urbana'),
('DaVinci Resolve', 11, 'Color grading');

-- ESCRITURA (id=12)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Redacción Creativa', 12, 'Creative writing'),
('Copywriting', 12, 'Redacción publicitaria'),
('Corrección de Textos', 12, 'Proofreading'),
('Guionismo', 12, 'Screenwriting'),
('SEO Writing', 12, 'Contenido optimizado'),
('Periodismo', 12, 'Reportajes'),
('Ghostwriting', 12, 'Escritura fantasma'),
('Redacción Técnica', 12, 'Manuales'),
('Blogging', 12, 'Blogs y artículos'),
('Storytelling', 12, 'Narrativa');

-- MARKETING DIGITAL (id=13)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('SEO', 13, 'Posicionamiento web'),
('Google Ads', 13, 'PPC advertising'),
('Social Media Manager', 13, 'Redes sociales'),
('Facebook Ads', 13, 'Meta advertising'),
('Community Manager', 13, 'Gestión de comunidad'),
('Email Marketing', 13, 'Newsletter campaigns'),
('Content Marketing', 13, 'Marketing de contenidos'),
('Google Analytics', 13, 'Análisis web'),
('Influencer Marketing', 13, 'Colaboraciones'),
('TikTok Marketing', 13, 'TikTok strategy');

-- CONSTRUCCIÓN (id=14)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Plomería', 14, 'Fontanería'),
('Electricidad Residencial', 14, 'Instalaciones eléctricas'),
('Albañilería', 14, 'Construcción'),
('Pintura de Construcción', 14, 'Pintura de paredes'),
('Carpintería Estructural', 14, 'Estructuras de madera'),
('Instalación de Pisos', 14, 'Cerámica, laminados'),
('Reparaciones del Hogar', 14, 'Handyman'),
('Impermeabilización', 14, 'Techos y azoteas'),
('Drywall', 14, 'Paneles de yeso'),
('Herrería', 14, 'Trabajos en metal');

-- BELLEZA (id=15)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Peluquería', 15, 'Corte y peinado'),
('Barbería', 15, 'Barber services'),
('Manicure y Pedicure', 15, 'Cuidado de uñas'),
('Uñas Acrílicas', 15, 'Nail art'),
('Maquillaje Profesional', 15, 'Makeup artist'),
('Maquillaje de Novias', 15, 'Bridal makeup'),
('Tratamientos Faciales', 15, 'Facial spa'),
('Extensiones de Pestañas', 15, 'Lash extensions'),
('Microblading', 15, 'Cejas'),
('Coloración Capilar', 15, 'Tintes y mechas');

-- MECÁNICA (id=16)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Mecánica Automotriz', 16, 'Reparación de autos'),
('Mecánica de Motos', 16, 'Motorcycles'),
('Latonería y Pintura', 16, 'Body shop'),
('Electricidad Automotriz', 16, 'Auto electrical'),
('Diagnóstico con Scanner', 16, 'OBD2 diagnostics'),
('Cambio de Aceite', 16, 'Oil change'),
('Sistema de Frenos', 16, 'Brake system'),
('Alineación y Balanceo', 16, 'Wheel alignment'),
('A/C Automotriz', 16, 'Car air conditioning'),
('Detailing Automotriz', 16, 'Car detailing');

-- JARDINERÍA (id=17)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Diseño de Jardines', 17, 'Landscaping design'),
('Jardinería General', 17, 'Garden maintenance'),
('Huertos Urbanos', 17, 'Urban farming'),
('Hidroponía', 17, 'Hydroponic growing'),
('Poda de Árboles', 17, 'Tree trimming'),
('Instalación de Césped', 17, 'Lawn installation'),
('Sistemas de Riego', 17, 'Irrigation systems'),
('Compostaje', 17, 'Composting'),
('Plantas de Interior', 17, 'Indoor plants'),
('Bonsái', 17, 'Bonsai care');

-- MODA Y COSTURA (id=18)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Costura Básica', 18, 'Basic sewing'),
('Patronaje', 18, 'Pattern making'),
('Diseño de Moda', 18, 'Fashion design'),
('Alta Costura', 18, 'Haute couture'),
('Reparación de Ropa', 18, 'Clothing repair'),
('Tapicería', 18, 'Upholstery'),
('Estampado Textil', 18, 'Textile printing'),
('Confección de Vestidos', 18, 'Dressmaking'),
('Asesoría de Imagen', 18, 'Image consulting'),
('Moda Sostenible', 18, 'Sustainable fashion');

-- ELECTRÓNICA (id=19)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Arduino', 19, 'Microcontroladores'),
('Raspberry Pi', 19, 'Mini computers'),
('Robótica Educativa', 19, 'Educational robotics'),
('Impresión 3D', 19, '3D printing'),
('Reparación de Celulares', 19, 'Phone repair'),
('Reparación de PCs', 19, 'Computer repair'),
('Domótica', 19, 'Home automation'),
('IoT', 19, 'Internet of Things'),
('Energía Solar', 19, 'Solar panels'),
('Circuitos Electrónicos', 19, 'Electronics');

-- HOGAR Y DECORACIÓN (id=20)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Decoración de Interiores', 20, 'Interior design'),
('Organización del Hogar', 20, 'Home organization'),
('Feng Shui', 20, 'Energy harmonization'),
('Restauración de Muebles', 20, 'Furniture restoration'),
('Pintura Decorativa', 20, 'Decorative painting'),
('DIY Hogar', 20, 'Do it yourself'),
('Limpieza Profesional', 20, 'Deep cleaning'),
('Organización de Eventos', 20, 'Event planning'),
('Etiqueta y Protocolo', 20, 'Etiquette'),
('Minimalismo', 20, 'Minimalist lifestyle');

-- =====================================================
-- VERIFICAR RESULTADOS
-- =====================================================

SELECT 
    COUNT(*) as total_categorias,
    (SELECT COUNT(*) FROM Habilidades) as total_habilidades
FROM Categorias;

SELECT 
    c.nombre_categoria,
    COUNT(h.id_habilidad) as habilidades
FROM Categorias c
LEFT JOIN Habilidades h ON c.id_categoria = h.id_categoria
GROUP BY c.id_categoria, c.nombre_categoria
ORDER BY c.id_categoria;

SELECT '✅ ¡Base de datos poblada exitosamente!' AS Resultado,
       '20 categorías y 200 habilidades insertadas' AS Detalle;
