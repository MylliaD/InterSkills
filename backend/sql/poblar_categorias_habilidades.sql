-- =====================================================
-- SCRIPT: Poblar Categorías y Habilidades
-- Base de datos: interskill
-- =====================================================

USE interskill;

-- =====================================================
-- LIMPIAR DATOS EXISTENTES (OPCIONAL - COMENTAR SI NO DESEAS BORRAR)
-- =====================================================
-- DELETE FROM Usuario_Habilidad;
-- DELETE FROM Habilidades;
-- DELETE FROM Categorias;
-- ALTER TABLE Categorias AUTO_INCREMENT = 1;
-- ALTER TABLE Habilidades AUTO_INCREMENT = 1;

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

-- =====================================================
-- INSERTAR HABILIDADES POR CATEGORÍA
-- =====================================================

-- TECNOLOGÍA E INFORMÁTICA (id_categoria = 1)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Programación en Python', 1, 'Desarrollo de aplicaciones y scripts con Python'),
('Desarrollo Web (HTML/CSS/JS)', 1, 'Creación de sitios web responsivos'),
('Desarrollo con React', 1, 'Desarrollo de aplicaciones web con React.js'),
('Backend con Node.js', 1, 'Desarrollo de servidores y APIs con Node.js'),
('Bases de Datos SQL', 1, 'Diseño y gestión de bases de datos relacionales'),
('Administración de Sistemas Linux', 1, 'Configuración y mantenimiento de servidores Linux'),
('Desarrollo de Apps Móviles', 1, 'Creación de aplicaciones para iOS y Android'),
('Ciberseguridad Básica', 1, 'Conceptos de seguridad informática y protección de datos'),
('Redes y Networking', 1, 'Configuración de redes LAN y WAN'),
('Soporte Técnico', 1, 'Resolución de problemas de hardware y software'),
('Excel Avanzado', 1, 'Fórmulas, tablas dinámicas y macros'),
('WordPress', 1, 'Creación y gestión de sitios web con WordPress'),
('Git y GitHub', 1, 'Control de versiones y colaboración en proyectos'),
('DevOps', 1, 'CI/CD, Docker, Kubernetes'),
('Inteligencia Artificial', 1, 'Machine Learning y Deep Learning básico');

-- DISEÑO GRÁFICO Y MULTIMEDIA (id_categoria = 2)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Adobe Photoshop', 2, 'Edición y retoque de imágenes profesional'),
('Adobe Illustrator', 2, 'Diseño vectorial y creación de logos'),
('Diseño de Logos', 2, 'Creación de identidad visual corporativa'),
('Diseño UI/UX', 2, 'Diseño de interfaces de usuario y experiencia'),
('Edición de Video (Premiere)', 2, 'Montaje y edición de videos profesionales'),
('After Effects', 2, 'Animación y efectos visuales'),
('Diseño 3D (Blender)', 2, 'Modelado y animación 3D'),
('Ilustración Digital', 2, 'Dibujo digital en Procreate o Photoshop'),
('Animación 2D', 2, 'Creación de animaciones dibujadas'),
('Diseño de Presentaciones', 2, 'PowerPoint y Google Slides profesionales'),
('Canva', 2, 'Diseño gráfico intuitivo para redes sociales'),
('InDesign', 2, 'Maquetación de revistas y libros'),
('Figma', 2, 'Diseño colaborativo de interfaces'),
('CorelDRAW', 2, 'Diseño gráfico vectorial'),
('Edición de Audio', 2, 'Edición de podcasts y música');

-- IDIOMAS (id_categoria = 3)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Inglés', 3, 'Enseñanza o práctica de inglés (todos los niveles)'),
('Español', 3, 'Enseñanza de español como lengua extranjera'),
('Francés', 3, 'Clases de francés básico a avanzado'),
('Alemán', 3, 'Enseñanza de alemán'),
('Italiano', 3, 'Clases de italiano'),
('Portugués', 3, 'Enseñanza de portugués'),
('Chino Mandarín', 3, 'Clases de chino mandarín'),
('Japonés', 3, 'Enseñanza de japonés'),
('Coreano', 3, 'Clases de coreano'),
('Árabe', 3, 'Enseñanza de árabe'),
('Ruso', 3, 'Clases de ruso'),
('Traducción e Interpretación', 3, 'Servicios de traducción profesional'),
('Lenguaje de Señas', 3, 'Enseñanza de lengua de señas'),
('Preparación TOEFL/IELTS', 3, 'Preparación para exámenes de certificación');

-- MÚSICA Y ARTE (id_categoria = 4)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Guitarra', 4, 'Clases de guitarra acústica o eléctrica'),
('Piano', 4, 'Enseñanza de piano clásico o moderno'),
('Canto', 4, 'Técnica vocal y entrenamiento de voz'),
('Batería', 4, 'Clases de batería y percusión'),
('Violín', 4, 'Enseñanza de violín'),
('Producción Musical', 4, 'Creación de música con software (FL Studio, Ableton)'),
('DJ', 4, 'Mezclas y técnicas de DJ'),
('Pintura al Óleo', 4, 'Técnicas de pintura al óleo'),
('Acuarela', 4, 'Pintura con acuarelas'),
('Dibujo Artístico', 4, 'Dibujo a lápiz y técnicas de sombreado'),
('Escultura', 4, 'Modelado en arcilla y otros materiales'),
('Caligrafía', 4, 'Arte de la escritura decorativa'),
('Origami', 4, 'Arte del plegado de papel'),
('Danza', 4, 'Clases de baile (salsa, ballet, contemporáneo)'),
('Teatro', 4, 'Actuación y expresión escénica');

-- COCINA Y GASTRONOMÍA (id_categoria = 5)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Cocina Internacional', 5, 'Platos de diversas culturas'),
('Repostería', 5, 'Postres, pasteles y dulces'),
('Panadería', 5, 'Elaboración de pan artesanal'),
('Cocina Vegana/Vegetariana', 5, 'Recetas sin productos animales'),
('Cocina Saludable', 5, 'Comida nutritiva y balanceada'),
('Coctelería', 5, 'Preparación de cócteles y bebidas'),
('Barista', 5, 'Preparación de café profesional'),
('Decoración de Tortas', 5, 'Fondant y decoración creativa'),
('Cocina Mexicana', 5, 'Platillos tradicionales mexicanos'),
('Cocina Italiana', 5, 'Pasta, pizza y platos italianos'),
('Cocina Asiática', 5, 'Sushi, wok y comida oriental'),
('BBQ y Asados', 5, 'Técnicas de parrilla y ahumado'),
('Conservas y Encurtidos', 5, 'Preservación de alimentos'),
('Cocina Molecular', 5, 'Técnicas modernas de gastronomía');

-- DEPORTES Y FITNESS (id_categoria = 6)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Entrenamiento Personal', 6, 'Rutinas de ejercicio personalizadas'),
('Yoga', 6, 'Clases de yoga (Hatha, Vinyasa, Ashtanga)'),
('Pilates', 6, 'Ejercicios de fortalecimiento core'),
('CrossFit', 6, 'Entrenamiento funcional de alta intensidad'),
('Running/Atletismo', 6, 'Técnica de carrera y preparación física'),
('Natación', 6, 'Clases de natación para todos los niveles'),
('Artes Marciales', 6, 'Karate, Taekwondo, Jiu-Jitsu'),
('Boxeo', 6, 'Técnicas de boxeo y defensa personal'),
('Ciclismo', 6, 'Entrenamiento en bicicleta'),
('Fútbol', 6, 'Entrenamiento y técnica futbolística'),
('Tenis', 6, 'Clases de tenis'),
('Volleyball', 6, 'Técnicas de volleyball'),
('Zumba/Aeróbicos', 6, 'Ejercicio cardiovascular con baile'),
('Calistenia', 6, 'Entrenamiento con peso corporal'),
('Nutrición Deportiva', 6, 'Planes alimenticios para atletas');

-- MANUALIDADES Y ARTESANÍAS (id_categoria = 7)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Tejido (Crochet)', 7, 'Tejido a gancho'),
('Tejido (Dos Agujas)', 7, 'Tejido con palillos'),
('Bisutería', 7, 'Creación de joyería artesanal'),
('Carpintería', 7, 'Trabajos en madera'),
('Cerámica', 7, 'Modelado y decoración de cerámica'),
('Scrapbooking', 7, 'Álbumes y decoración de recuerdos'),
('Macramé', 7, 'Tejido decorativo con nudos'),
('Velas Artesanales', 7, 'Fabricación de velas decorativas'),
('Jabones Artesanales', 7, 'Elaboración de jabones naturales'),
('Bordado', 7, 'Bordado a mano y punto de cruz'),
('Reciclaje Creativo', 7, 'Reutilización de materiales'),
('Papel Maché', 7, 'Figuras y decoración con papel'),
('Resina Epoxi', 7, 'Creación de accesorios con resina'),
('Pintura en Tela', 7, 'Decoración de textiles');

-- EDUCACIÓN Y TUTORÍA (id_categoria = 8)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Matemáticas', 8, 'Tutoría de matemáticas (todos los niveles)'),
('Física', 8, 'Clases particulares de física'),
('Química', 8, 'Tutoría de química'),
('Biología', 8, 'Clases de biología'),
('Historia', 8, 'Enseñanza de historia'),
('Literatura', 8, 'Análisis literario y comprensión lectora'),
('Geografía', 8, 'Clases de geografía'),
('Inglés Escolar', 8, 'Refuerzo de inglés para estudiantes'),
('Preparación de Exámenes', 8, 'Apoyo para exámenes importantes'),
('Educación Infantil', 8, 'Enseñanza preescolar'),
('Educación Especial', 8, 'Apoyo a estudiantes con necesidades especiales'),
('Filosofía', 8, 'Clases de filosofía'),
('Música para Niños', 8, 'Iniciación musical infantil'),
('Técnicas de Estudio', 8, 'Métodos de aprendizaje efectivo');

-- NEGOCIOS Y EMPRENDIMIENTO (id_categoria = 9)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Contabilidad Básica', 9, 'Conceptos contables y finanzas personales'),
('Plan de Negocios', 9, 'Creación de planes de negocio'),
('Marketing', 9, 'Estrategias de marketing tradicional'),
('Ventas', 9, 'Técnicas de venta y negociación'),
('Administración de Empresas', 9, 'Gestión empresarial'),
('Recursos Humanos', 9, 'Gestión de talento humano'),
('E-commerce', 9, 'Creación y gestión de tiendas online'),
('Emprendimiento', 9, 'Mentoría para emprendedores'),
('Gestión de Proyectos', 9, 'Metodologías ágiles (Scrum, Kanban)'),
('Consultoría Empresarial', 9, 'Asesoría para empresas'),
('Importación/Exportación', 9, 'Comercio internacional'),
('Finanzas Personales', 9, 'Ahorro e inversión personal'),
('Atención al Cliente', 9, 'Servicio y experiencia del cliente'),
('Liderazgo', 9, 'Desarrollo de habilidades de liderazgo');

-- SALUD Y BIENESTAR (id_categoria = 10)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Masajes Terapéuticos', 10, 'Masajes de relajación y descontracturantes'),
('Reiki', 10, 'Sanación energética'),
('Meditación', 10, 'Técnicas de meditación mindfulness'),
('Tarot', 10, 'Lectura de cartas de tarot'),
('Astrología', 10, 'Lectura de carta astral'),
('Aromaterapia', 10, 'Uso terapéutico de aceites esenciales'),
('Reflexología', 10, 'Masaje reflexológico'),
('Acupuntura', 10, 'Medicina tradicional china'),
('Coaching de Vida', 10, 'Mentoring y desarrollo personal'),
('Psicología', 10, 'Orientación psicológica'),
('Primeros Auxilios', 10, 'RCP y atención de emergencias'),
('Terapia Ocupacional', 10, 'Rehabilitación funcional'),
('Fisioterapia', 10, 'Rehabilitación física'),
('Quiropráctica', 10, 'Ajustes vertebrales');

-- FOTOGRAFÍA Y VIDEO (id_categoria = 11)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Fotografía Digital', 11, 'Técnicas de fotografía con cámara DSLR'),
('Fotografía de Retrato', 11, 'Retratos profesionales'),
('Fotografía de Eventos', 11, 'Bodas, cumpleaños y eventos sociales'),
('Fotografía de Producto', 11, 'Fotografía comercial y publicitaria'),
('Fotografía con Drone', 11, 'Fotografía aérea'),
('Lightroom', 11, 'Edición de fotografías con Lightroom'),
('Dirección de Fotografía', 11, 'Cinematografía y lighting'),
('Producción de Video', 11, 'Producción audiovisual completa'),
('Edición con DaVinci Resolve', 11, 'Color grading y edición profesional'),
('Fotografía Macro', 11, 'Fotografía de primeros planos'),
('Fotografía Nocturna', 11, 'Long exposure y astrofotografía'),
('Streaming', 11, 'Configuración de transmisiones en vivo'),
('YouTube', 11, 'Creación de contenido para YouTube');

-- ESCRITURA Y REDACCIÓN (id_categoria = 12)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Redacción Creativa', 12, 'Escritura de cuentos y novelas'),
('Copywriting', 12, 'Redacción publicitaria persuasiva'),
('Redacción de Contenidos', 12, 'Artículos para blogs y web'),
('Corrección de Estilo', 12, 'Revisión y edición de textos'),
('Guionismo', 12, 'Escritura de guiones para cine/video'),
('Periodismo', 12, 'Redacción periodística'),
('Poesía', 12, 'Escritura de poesía'),
('Ghostwriting', 12, 'Escritura por encargo'),
('Escritura Técnica', 12, 'Manuales y documentación técnica'),
('Redacción Académica', 12, 'Ensayos y trabajos universitarios'),
('Storytelling', 12, 'Narrativa de historias para marcas'),
('SEO Writing', 12, 'Redacción optimizada para buscadores'),
('Edición de Libros', 12, 'Edición y maquetación de libros');

-- MARKETING DIGITAL (id_categoria = 13)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('SEO', 13, 'Optimización para motores de búsqueda'),
('SEM/Google Ads', 13, 'Publicidad en Google'),
('Redes Sociales', 13, 'Gestión de social media'),
('Facebook Ads', 13, 'Publicidad en Facebook e Instagram'),
('Email Marketing', 13, 'Campañas de email marketing'),
('Marketing de Contenidos', 13, 'Estrategia de contenidos'),
('Community Manager', 13, 'Gestión de comunidades online'),
('Google Analytics', 13, 'Análisis de tráfico web'),
('Influencer Marketing', 13, 'Colaboraciones con influencers'),
('Growth Hacking', 13, 'Estrategias de crecimiento acelerado'),
('Affiliate Marketing', 13, 'Marketing de afiliados'),
('TikTok Marketing', 13, 'Estrategias para TikTok'),
('LinkedIn Marketing', 13, 'Marketing B2B en LinkedIn');

-- CONSTRUCCIÓN Y REPARACIONES (id_categoria = 14)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Plomería', 14, 'Instalación y reparación de fontanería'),
('Electricidad Doméstica', 14, 'Instalaciones eléctricas residenciales'),
('Albañilería', 14, 'Construcción y remodelación'),
('Pintura de Interiores', 14, 'Pintura de paredes y techos'),
('Pintura de Exteriores', 14, 'Fachadas y muros externos'),
('Instalación de Pisos', 14, 'Cerámica, porcelanato y laminados'),
('Carpintería Estructural', 14, 'Construcción de estructuras de madera'),
('Herrería', 14, 'Trabajos en metal y soldadura'),
('Instalación de Aire Acondicionado', 14, 'Climatización'),
('Techos y Azoteas', 14, 'Impermeabilización'),
('Ventanas y Puertas', 14, 'Instalación y reparación'),
('Drywall', 14, 'Instalación de paneles de yeso'),
('Limpieza de Tanques', 14, 'Mantenimiento de sistemas de agua');

-- BELLEZA Y CUIDADO PERSONAL (id_categoria = 15)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Peluquería', 15, 'Corte y peinado profesional'),
('Barbería', 15, 'Cortes y arreglo de barba'),
('Manicure y Pedicure', 15, 'Cuidado de uñas'),
('Uñas Acrílicas', 15, 'Diseño de uñas con acrílico'),
('Maquillaje Profesional', 15, 'Maquillaje para eventos'),
('Maquillaje de Novias', 15, 'Maquillaje nupcial'),
('Depilación', 15, 'Técnicas de depilación'),
('Tratamientos Faciales', 15, 'Cuidado de la piel'),
('Extensiones de Pestañas', 15, 'Aplicación de pestañas'),
('Cejas (Microblading)', 15, 'Técnica de micropigmentación'),
('Coloración de Cabello', 15, 'Tintes y mechas'),
('Peinados para Eventos', 15, 'Peinados de fiesta'),
('Estética Corporal', 15, 'Tratamientos reductores'),
('SPA y Relajación', 15, 'Tratamientos de spa');

-- MECÁNICA Y AUTOMOTRIZ (id_categoria = 16)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Mecánica Automotriz', 16, 'Reparación de vehículos'),
('Mecánica de Motos', 16, 'Mantenimiento de motocicletas'),
('Latonería y Pintura', 16, 'Reparación de carrocería'),
('Electricidad Automotriz', 16, 'Sistema eléctrico de vehículos'),
('Diagnóstico con Scanner', 16, 'Diagnóstico electrónico'),
('Cambio de Aceite', 16, 'Mantenimiento preventivo'),
('Reparación de Frenos', 16, 'Sistema de frenado'),
('Alineación y Balanceo', 16, 'Geometría de vehículos'),
('Aire Acondicionado Automotriz', 16, 'Climatización vehicular'),
('Mecánica de Bicicletas', 16, 'Reparación de bicicletas'),
('Detallado de Autos', 16, 'Limpieza profunda y estética'),
('Audio para Autos', 16, 'Instalación de sistemas de sonido');

-- JARDINERÍA Y PAISAJISMO (id_categoria = 17)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Diseño de Jardines', 17, 'Planificación de espacios verdes'),
('Jardinería Ornamental', 17, 'Mantenimiento de jardines'),
('Huertos Urbanos', 17, 'Cultivo de vegetales en casa'),
('Hidroponía', 17, 'Cultivo sin suelo'),
('Poda de Árboles', 17, 'Poda ornamental y frutal'),
('Césped y Pastos', 17, 'Instalación y mantenimiento'),
('Sistemas de Riego', 17, 'Instalación de riego automático'),
('Compostaje', 17, 'Elaboración de abono orgánico'),
('Plantas de Interior', 17, 'Cuidado de plantas domésticas'),
('Bonsái', 17, 'Cultivo de árboles miniatura'),
('Plantas Medicinales', 17, 'Cultivo de hierbas curativas'),
('Diseño de Terrazas', 17, 'Espacios verdes en altura'),
('Control de Plagas', 17, 'Manejo ecológico de plagas');

-- MODA Y COSTURA (id_categoria = 18)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Costura Básica', 18, 'Confección de ropa sencilla'),
('Patronaje', 18, 'Diseño de patrones de ropa'),
('Alta Costura', 18, 'Confección de prendas a medida'),
('Diseño de Moda', 18, 'Creación de colecciones'),
('Confección de Vestidos', 18, 'Vestidos de fiesta y novia'),
('Reparación de Ropa', 18, 'Arreglos y ajustes'),
('Tapicería', 18, 'Forrado de muebles'),
('Estampado de Telas', 18, 'Técnicas de estampado'),
('Teñido de Telas', 18, 'Tintura textil'),
('Cortinas y Decoración', 18, 'Confección de cortinajes'),
('Asesoría de Imagen', 18, 'Personal shopper y estilismo'),
('Moda Sostenible', 18, 'Reciclaje y upcycling de ropa');

-- ELECTRÓNICA Y ROBÓTICA (id_categoria = 19)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Arduino', 19, 'Programación de microcontroladores'),
('Raspberry Pi', 19, 'Proyectos con mini computadora'),
('Robótica Educativa', 19, 'Enseñanza de robótica'),
('Impresión 3D', 19, 'Diseño e impresión 3D'),
('Circuitos Electrónicos', 19, 'Diseño de circuitos'),
('Reparación de Electrodomésticos', 19, 'Reparación de aparatos'),
('Reparación de Celulares', 19, 'Mantenimiento de smartphones'),
('Reparación de Computadoras', 19, 'Hardware de PC'),
('Domotica', 19, 'Automatización del hogar'),
('IoT (Internet de las Cosas)', 19, 'Dispositivos conectados'),
('Drones (Construcción)', 19, 'Ensamblaje de drones'),
('Energía Solar', 19, 'Instalación de paneles solares'),
('Audio Profesional', 19, 'Configuración de sistemas de audio');

-- HOGAR Y DECORACIÓN (id_categoria = 20)
INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion) VALUES
('Decoración de Interiores', 20, 'Diseño de espacios habitables'),
('Organización del Hogar', 20, 'Marie Kondo y orden'),
('Feng Shui', 20, 'Armonización de espacios'),
('Restauración de Muebles', 20, 'Recuperación de muebles antiguos'),
('Pintura Decorativa', 20, 'Técnicas de pintura artística'),
('DIY Decoración', 20, 'Proyectos de decoración casera'),
('Limpieza Profunda', 20, 'Técnicas de limpieza profesional'),
('Organización de Eventos', 20, 'Planificación de fiestas'),
('Etiqueta y Protocolo', 20, 'Modales y buenos hábitos'),
('Reciclaje Doméstico', 20, 'Gestión de residuos en casa');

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

-- =====================================================
-- FIN DEL SCRIPT
-- =====================================================
SELECT '✅ Base de datos poblada exitosamente!' AS Resultado;
