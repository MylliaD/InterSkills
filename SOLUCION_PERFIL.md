# 🔧 SOLUCIÓN RÁPIDA - Problemas con Perfil

## ❌ Problema
- Categorías/Habilidades no cargan
- No se pueden guardar redes sociales

## ✅ Solución: LIMPIAR CACHÉ DEL NAVEGADOR

### Opción 1: Recarga FORZADA (MÁS RÁPIDO)
1. Abre: `https://localhost:5000/HTML/perfil.html`
2. Presiona **Ctrl + Shift + R** (Chrome/Edge)
   O **Ctrl + F5** (Firefox)
3. Esto recarga SIN caché

### Opción 2: Limpiar Caché Completo
1. Presiona **Ctrl + Shift + Delete**
2. Selecciona:
   - ✅ Archivos e imágenes en caché
   - ✅ Última hora
3. Click "Borrar datos"
4. Refresca la página

---

## 🧪 VERIFICAR QUE FUNCIONA

### Test 1: Habilidades
1. Ve a tab **"Habilidades"**
2. **ABRE LA CONSOLA** (F12)
3. Deberías ver en consola:
   ```
   Cargando categorías...
   Categorías recibidas: {ok: true, categorías: Array(20)}
   Categorías cargadas: 20
   ```
4. El dropdown debe tener **20 categorías**

### Test 2: Redes Sociales
1. Ve a tab **"Redes Sociales"**
2. Rellena un campo (ej: TikTok):
   ```
   https://tiktok.com/@tuusuario
   ```
3. Click **"Guardar Redes Sociales"**
4. Deberías ver: **"✅ Redes sociales actualizadas correctamente"**

---

## 🐛 Si AÚN no funciona

### Envíame captura de:
1. **Consola del navegador** (F12 → pestaña Console)
2. **Pestaña Network** (F12 → Network → recarga página)
   - Busca `perfil.js` - debe decir `200 OK`
   - Si dice `304 Not Modified`, el caché no se limpió

### Último recurso: Modo incógnito
1. Abre ventana de incógnito: **Ctrl + Shift + N**
2. Ve a: `https://localhost:5000/HTML/perfil.html`
3. Acepta certificado SSL
4. Si funciona aquí, el problema ES caché

---

## ⚙️ ¿Reiniciar servidor?

**NO es necesario**. El servidor está corriendo bien.

Solo si cambias código del **backend** necesitas reiniciar.
