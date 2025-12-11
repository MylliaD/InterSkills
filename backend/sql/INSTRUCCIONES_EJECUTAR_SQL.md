# 🗄️ Instrucciones para Ejecutar Script SQL

## Problema
El cliente MySQL no está disponible en la línea de comandos de PowerShell.

## ✅ Solución: Usar MySQL Workbench

### Paso 1: Abrir MySQL Workbench
1. Buscar "MySQL Workbench" en el menú de inicio de Windows
2. Hacer doble click para abrir

### Paso 2: Conectar a la Base de Datos
1. En la pantalla de inicio, hacer click en tu conexión local
2. Generalmente se llama: **"Local instance MySQL"**
3. Ingresar tu contraseña de MySQL
4. Click en **"OK"**

### Paso 3: Abrir el Script SQL
1. En el menú superior, ir a: **File → Open SQL Script...**
2. Navegar a la carpeta:
   ```
   C:\Users\Gabriel\OneDrive\Desktop\Proyecto_Interskills_5.0\backend\sql\
   ```
3. Seleccionar el archivo: **`poblar_categorias_habilidades.sql`**
4. Click en **"Abrir"**

### Paso 4: Ejecutar el Script
1. Verás el contenido del archivo en el editor
2. Click en el icono del **rayo** ⚡ (Execute)
   - O presionar: `Ctrl + Shift + Enter`
3. Esperar a que termine la ejecución (puede tardar unos segundos)

### Paso 5: Verificar Resultados
Al final del script verás mensajes como:
- ✅ Total de categorías insertadas: **20**
- ✅ Total de habilidades insertadas: **250+**
- Lista de categorías con cantidad de habilidades cada una

---

## 🔄 Alternativa: Ejecutar desde CMD (no PowerShell)

Si tienes MySQL instalado pero no funciona en PowerShell:

1. Abrir **CMD** (no PowerShell):
   - Presionar `Win + R`
   - Escribir: `cmd`
   - Enter

2. Navegar al directorio:
   ```cmd
   cd C:\Users\Gabriel\OneDrive\Desktop\Proyecto_Interskills_5.0\backend\sql
   ```

3. Ejecutar:
   ```cmd
   mysql -u root -p interskill < poblar_categorias_habilidades.sql
   ```

4. Ingresar tu contraseña cuando te la pida

---

## ✅ Después de Ejecutar

1. **Reiniciar el servidor Node.js**:
   - Ctrl+C para detener
   - `node servidor.js` para reiniciar

2. **Probar en el navegador**:
   - Ir a la página de publicar oferta
   - Los dropdowns de categoría y habilidad estarán llenos

---

## 📊 Qué se Insertó

### 20 Categorías:
- Tecnología e Informática
- Diseño Gráfico y Multimedia
- Idiomas
- Música y Arte
- Cocina y Gastronomía
- Deportes y Fitness
- Manualidades y Artesanías
- Educación y Tutoría
- Negocios y Emprendimiento
- Salud y Bienestar
- Fotografía y Video
- Escritura y Redacción
- Marketing Digital
- Construcción y Reparaciones
- Belleza y Cuidado Personal
- Mecánica y Automotriz
- Jardinería y Paisajismo
- Moda y Costura
- Electrónica y Robótica
- Hogar y Decoración

### 250+ Habilidades Distribuidas
Cada categoría tiene entre 10-15 habilidades relacionadas.

---

## ❓ Solución de Problemas

### "Error: Duplicate entry"
**Causa**: Ya existen datos en las tablas

**Solución**: Editar el script y descomentar las líneas de limpieza:
```sql
DELETE FROM Usuario_Habilidad;
DELETE FROM Habilidades;
DELETE FROM Categorias;
```

### "Unknown database 'interskill'"
**Causa**: La base de datos no existe

**Solución**: Crear primero la base de datos:
```sql
CREATE DATABASE interskill;
USE interskill;
```

### "Access denied"
**Causa**: Contraseña incorrecta

**Solución**: Verificar tu contraseña de MySQL
