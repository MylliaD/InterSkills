-- =====================================================
-- SCRIPT: Permitir NULL en id_habilidad
-- Base de datos: interskill
-- Tabla: ofertas_publicas
-- =====================================================

USE interskill;

-- Modificar la columna id_habilidad para permitir valores NULL
ALTER TABLE ofertas_publicas 
MODIFY COLUMN id_habilidad INT NULL;

-- Verificar el cambio
DESCRIBE ofertas_publicas;

-- Mensaje de confirmación
SELECT 'Tabla ofertas_publicas actualizada correctamente. 
La columna id_habilidad ahora permite valores NULL.' AS Resultado;
