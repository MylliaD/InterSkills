-- =====================================================
-- VERIFICACIÓN: Revisar si hay datos en las tablas
-- =====================================================

USE interskill;

-- Ver cuántas categorías hay
SELECT COUNT(*) as total_categorias FROM Categorias;

-- Ver cuántas habilidades hay
SELECT COUNT(*) as total_habilidades FROM Habilidades;

-- Ver las primeras 5 categorías
SELECT * FROM Categorias LIMIT 5;

-- Ver las primeras 5 habilidades
SELECT * FROM Habilidades LIMIT 5;

-- Ver resumen completo
SELECT 
    'Categorias' as tabla,
    COUNT(*) as registros
FROM Categorias
UNION ALL
SELECT 
    'Habilidades' as tabla,
    COUNT(*) as registros
FROM Habilidades;
