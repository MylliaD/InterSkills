-- =====================================================
-- DIAGNÓSTICO COMPLETO: Verificar tablas y datos
-- =====================================================

USE interskill;

-- 1. Verificar que la tabla se llame exactamente "Categorias" o "categorias"
SHOW TABLES LIKE '%ategor%';

-- 2. Ver estructura de la tabla
DESCRIBE Categorias;

-- 3. Ver primeras 10 categorías
SELECT * FROM Categorias LIMIT 10;

-- 4. Test del query exacto que usa el backend
SELECT id_categoria, nombre_categoria 
FROM categorias 
ORDER BY nombre_categoria ASC;

-- Nota: MySQL en Windows a veces es case-insensitive, 
-- pero en Linux es case-sensitive.
-- El backend usa "categorias" (minúscula) en la query
-- pero creamos la tabla como "Categorias" (mayúscula)
