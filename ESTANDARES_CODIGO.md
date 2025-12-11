# 📐 Tabla de Estándares de Estilo de Código - InterSkills 5.0

## 📋 Convenciones de Nomenclatura

Este documento establece los estándares de codificación utilizados en el proyecto InterSkills 5.0.

---

## 1️⃣ Nombres de Variables

### Reglas Aplicadas

| Regla | Descripción | Ejemplo |
|-------|-------------|---------|
| **camelCase** | Variables y constantes locales | `usuarioActual`, `idOferta` |
| **UPPER_SNAKE_CASE** | Constantes globales/configuración | `API_URL`, `LIMITE` |
| **Descriptivos** | Nombres claros y significativos | `paginaActual` (no `pg`) |
| **Prefijos booleanos** | is, has, can para booleanos | `esMiPerfil`, `hayMas` |
| **Sin abreviaturas** | Nombres completos preferidos | `usuarioLogueadoId` (no `usrId`) |

### 📸 10 Ejemplos del Proyecto

#### Ejemplo 1: Constante de configuración
```javascript
// Archivo: frontend/JAVASCRIPT/dashboard.js (línea 1)
const API_URL = "https://localhost:5000";
```
**Estándar**: UPPER_SNAKE_CASE para URLs de configuración

---

#### Ejemplo 2: Variable de estado
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 8)
let usuarioActual = null; // El que está logueado
```
**Estándar**: camelCase descriptivo con comentario explicativo

---

#### Ejemplo 3: ID específico
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 9)
let idUsuarioPerfil = null; // El perfil que estamos viendo
```
**Estándar**: camelCase con prefijo `id` para identificadores

---

#### Ejemplo 4: Variable booleana
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 10)
let esMiPerfil = false;
```
**Estándar**: Prefijo `es` para booleanos en español

---

#### Ejemplo 5: Bandera de inicialización
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 13)
let infoInicializado = false;
```
**Estándar**: Sufijo `Inicializado` para control de estado

---

#### Ejemplo 6: Array descriptivo
```javascript
// Archivo: frontend/JAVASCRIPT/detalle_oferta.js (línea 6)
let habilidadesOferta = []; // habilidades del dueño de la oferta
```
**Estándar**: Plural para colecciones

---

#### Ejemplo 7: Variable de paginación
```javascript
// Archivo: frontend/JAVASCRIPT/notificaciones.js (línea 6)
let paginaActual = 1;
```
**Estándar**: camelCase con contexto claro

---

#### Ejemplo 8: Constante numérica
```javascript
// Archivo: frontend/JAVASCRIPT/notificaciones.js (línea 7)
const LIMITE = 15;
```
**Estándar**: UPPER_SNAKE_CASE para límites constantes

---

#### Ejemplo 9: Variable de filtro
```javascript
// Archivo: frontend/JAVASCRIPT/notificaciones.js (línea 14)
let filtroEstado = null;   // "leidas" | "no-leidas" | null
```
**Estándar**: camelCase con prefijo `filtro` + comentario de valores

---

#### Ejemplo 10: Elemento DOM
```javascript
// Archivo: frontend/JAVASCRIPT/publicar_oferta.js (línea 72)
const infoHabilidad = document.getElementById("infoHabilidad");
```
**Estándar**: camelCase manteniendo coherencia con ID HTML

---

## 2️⃣ Nombres de Funciones/Métodos

### Reglas Aplicadas

| Regla | Descripción | Ejemplo |
|-------|-------------|---------|
| **camelCase** | Todas las funciones | `cargarCategorias()`, `enviarFormulario()` |
| **Verbo inicial** | Acción + sustantivo | `cargar`, `guardar`, `mostrar`, `render` |
| **Async explícito** | `async function` para operaciones asíncronas | `async function cargarDatos()` |
| **Prefijos comunes** | get, set, is, has, load, save | `cargarUsuario()`, `guardarPerfil()` |
| **Sin guiones** | Solo camelCase, nunca snake_case | `cargarHabilidades` (no `cargar_habilidades`) |

### 📸 10 Ejemplos del Proyecto

#### Ejemplo 1: Función asíncrona de carga
```javascript
// Archivo: frontend/JAVASCRIPT/publicar_oferta.js (línea 18)
async function cargarCategorias() {
    // Carga categorías desde API
}
```
**Estándar**: `async function` + verbo `cargar` + sustantivo

---

#### Ejemplo 2: Handler de formulario
```javascript
// Archivo: frontend/JAVASCRIPT/publicar_oferta.js (línea 122)
async function enviarFormulario(e) {
    e.preventDefault();
    // ...
}
```
**Estándar**: Verbo de acción + sustantivo + parámetro descriptivo

---

#### Ejemplo 3: Función de renderizado
```javascript
// Archivo: frontend/JAVASCRIPT/ofertas_publicas.js (línea 94)
function renderCard(o) {
    // Renderiza tarjeta de oferta
}
```
**Estándar**: `render` + componente UI

---

#### Ejemplo 4: Función de visualización
```javascript
// Archivo: frontend/JAVASCRIPT/publicar_oferta.js (línea 97)
function previsualizarImagenes() {
    // Muestra preview de imágenes
}
```
**Estándar**: Verbo infinitivo descriptivo

---

#### Ejemplo 5: Función de listado
```javascript
// Archivo: frontend/JAVASCRIPT/publicar_oferta.js (línea 110)
function listarArchivos() {
    // Lista archivos seleccionados
}
```
**Estándar**: `listar` + tipo de dato plural

---

#### Ejemplo 6: Configuración de componente
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 138)
function configurarLogout() {
    // Configura evento logout
}
```
**Estándar**: `configurar` + funcionalidad

---

#### Ejemplo 7: Inicialización
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 157)
function inicializarTabs() {
    // Inicializa sistema de pestañas
}
```
**Estándar**: `inicializar` + componente plural

---

#### Ejemplo 8: Acción de guardado
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 458)
async function guardarExperiencia(e) {
    // Guarda experiencia laboral
}
```
**Estándar**: `guardar` + entidad + evento como parámetro

---

#### Ejemplo 9: Función de filtro
```javascript
// Archivo: frontend/JAVASCRIPT/notificaciones.js (línea 42)
function activarFiltros() {
    // Activa sistema de filtros
}
```
**Estándar**: Verbo + sustantivo plural

---

#### Ejemplo 10: Modal
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js (línea 870)
function cerrarModal(id) {
    // Cierra modal específico
}
```
**Estándar**: Verbo + sustantivo + parámetro ID

---

## 3️⃣ Nombres de Clases/Componentes

### Reglas Aplicadas

| Regla | Descripción | Ejemplo |
|-------|-------------|---------|
| **PascalCase** | Primera letra de cada palabra mayúscula | `UsuarioController`, `OfertaModel` |
| **Sustantivos** | Nombres descriptivos del componente | `Conexion`, `Router` |
| **Sufijos Backend** | Controller, Model, Service, Router | `autenticarRouter`, `usuarioService` |
| **CSS BEM** | Bloques con guiones | `.user-card`, `.modal-overlay` |

### 📸 10 Ejemplos del Proyecto

#### Ejemplo 1: Clase CSS - Botón
```css
/* Archivo: frontend/CSS/estilos.css */
.btn-primary {
    background: var(--primary-color);
    color: white;
}
```
**Estándar**: BEM con prefijo de tipo + modificador

---

#### Ejemplo 2: Clase CSS - Tarjeta
```css
/* Archivo: frontend/CSS/dashboard.css */
.user-card {
    padding: 1.5rem;
    border-radius: 8px;
}
```
**Estándar**: Sustantivo compuesto con guión

---

#### Ejemplo 3: Clase CSS - Modal
```css
/* Archivo: frontend/CSS/modales.css */
.modal-overlay {
    position: fixed;
    background: rgba(0, 0, 0, 0.7);
}
```
**Estándar**: Componente + elemento con guión

---

#### Ejemplo 4: Clase CSS - Header
```css
/* Archivo: frontend/CSS/perfil.css */
.user-header {
    display: flex;
    align-items: center;
}
```
**Estándar**: Entidad + sección

---

#### Ejemplo 5: Clase CSS - Formulario
```css
/* Archivo: frontend/CSS/estilos.css */
.form-group {
    margin-bottom: 1rem;
}
```
**Estándar**: Tipo + agrupación

---

#### Ejemplo 6: Clase CSS - Estado
```css
/* Archivo: frontend/CSS/chat.css */
.message-sent {
    background: #d1f7d6;
    align-self: flex-end;
}
```
**Estándar**: Elemento + estado/modificador

---

#### Ejemplo 7: Clase CSS - Dark Mode
```css
/* Archivo: frontend/CSS/estilos.css */
body.dark-mode {
    background: #1a1a1a;
    color: #ffffff;
}
```
**Estándar**: Modificador de tema con guión

---

#### Ejemplo 8: Clase CSS - Input
```css
/* Archivo: frontend/CSS/estilos.css */
.input-field {
    width: 100%;
    padding: 0.75rem;
}
```
**Estándar**: Tipo de componente + elemento

---

#### Ejemplo 9: Clase CSS - Container
```css
/* Archivo: frontend/CSS/ofertas.css */
.offer-card-container {
    display: grid;
    gap: 1.5rem;
}
```
**Estándar**: Contexto + elemento + contenedor

---

#### Ejemplo 10: Clase CSS - Botón Estado
```css
/* Archivo: frontend/CSS/estilos.css */
.btn-secondary {
    background: var(--secondary-color);
}
```
**Estándar**: Tipo + variante semántica

---

## 4️⃣ Nivel de Indentación

### Reglas Aplicadas

| Regla | Descripción | Valor |
|-------|-------------|-------|
| **Espacios** | Usar espacios, no tabs | 4 espacios / 2 espacios según archivo |
| **Consistencia** | Mismo nivel en todo el archivo | ✅ |
| **Anidamiento** | Máximo 4 niveles recomendado | 1-4 niveles |
| **HTML** | 2 espacios por nivel | `<div>\n  <p>` |
| **JavaScript** | 4 espacios por nivel | `if () {\n    ...` |
| **CSS** | 2 espacios por nivel | `.clase {\n  prop: val;` |

### 📸 10 Ejemplos del Proyecto

#### Ejemplo 1: Indentación JavaScript - Nivel 1
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js
async function cargarSesionActual() {
    try {
        const res = await fetch(`${API_URL}/api/autenticacion/sesion`);
        const data = await res.json();
    } catch (error) {
        console.error(error);
    }
}
```
**Estándar**: 4 espacios por nivel

---

#### Ejemplo 2: Indentación JavaScript - Nivel 2-3
```javascript
// Archivo: frontend/JAVASCRIPT/ofertas_publicas.js
async function cargarOfertas() {
    try {
        const res = await fetch(url);
        if (res.ok) {
            const data = await res.json();
            if (data.ofertas) {
                renderOfertas(data.ofertas);
            }
        }
    } catch (err) {
        console.error(err);
    }
}
```
**Estándar**: 4 espacios con 3 niveles de anidamiento

---

#### Ejemplo 3: Indentación HTML - Nivel 1-2
```html
<!-- Archivo: frontend/HTML/perfil.html -->
<div class="user-card">
  <div class="user-header">
    <img src="/uploads/perfil/default.jpg" alt="Foto">
    <h2 id="perfilNombre">Usuario</h2>
  </div>
</div>
```
**Estándar**: 2 espacios por nivel

---

#### Ejemplo 4: Indentación CSS - Nivel 1-2
```css
/* Archivo: frontend/CSS/estilos.css */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
}

.dark-mode .modal-overlay {
  background: rgba(0, 0, 0, 0.9);
}
```
**Estándar**: 2 espacios, selectores sin indentación extra

---

#### Ejemplo 5: Indentación JavaScript - Arrow Functions
```javascript
// Archivo: frontend/JAVASCRIPT/notificaciones.js
notificaciones.forEach(n => {
    const card = renderNotificacion(n);
    container.innerHTML += card;
});
```
**Estándar**: 4 espacios dentro de arrow function

---

#### Ejemplo 6: Indentación JavaScript - if/else
```javascript
// Archivo: frontend/JAVASCRIPT/buscar.js
if (data.ok) {
    resultados = data.usuarios;
    renderResultados(resultados);
} else {
    mostrarError("No se encontraron resultados");
}
```
**Estándar**: Bloques indentados consistentemente

---

#### Ejemplo 7: Indentación HTML - Formulario
```html
<!-- Archivo: frontend/HTML/registro.html -->
<form id="registroForm">
  <div class="form-group">
    <label for="nombre">Nombre completo *</label>
    <input type="text" id="nombre" required>
  </div>
</form>
```
**Estándar**: 2 espacios, elementos anidados claramente visibles

---

#### Ejemplo 8: Indentación JavaScript - Objetos
```javascript
// Archivo: frontend/JAVASCRIPT/publicar_oferta.js
const oferta = {
    id_categoria: categoria,
    id_habilidad: habilidad,
    titulo: titulo,
    descripcion: descripcion
};
```
**Estándar**: Propiedades de objeto indentadas 4 espacios

---

#### Ejemplo 9: Indentación CSS - Media Query
```css
/* Archivo: frontend/CSS/responsivo.css */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .user-card {
    width: 100%;
  }
}
```
**Estándar**: Contenido de media query indentado 2 espacios

---

#### Ejemplo 10: Indentación JavaScript - Template Literal
```javascript
// Archivo: frontend/JAVASCRIPT/perfil.js
const html = `
    <div class="experiencia-item">
        <h4>${exp.cargo}</h4>
        <p>${exp.empresa}</p>
    </div>
`;
```
**Estándar**: HTML dentro de template literal indentado para legibilidad

---

## 📊 Resumen de Convenciones

| Categoría | Convención | Ejemplos |
|-----------|------------|----------|
| **Variables** | camelCase / UPPER_SNAKE_CASE | `usuarioActual`, `API_URL` |
| **Funciones** | camelCase con verbo | `cargarDatos()`, `guardarPerfil()` |
| **Clases CSS** | kebab-case (BEM) | `.user-card`, `.btn-primary` |
| **Indentación JS** | 4 espacios | `if () {\n    ...\n}` |
| **Indentación HTML** | 2 espacios | `<div>\n  <p></p>\n</div>` |
| **Indentación CSS** | 2 espacios | `.clase {\n  prop: val;\n}` |
| **Booleanos** | Prefijo es/has/can | `esMiPerfil`, `hayMas` |
| **IDs** | Prefijo id | `idUsuario`, `idOferta` |
| **Arrays** | Plural | `habilidades`, `ofertas` |
| **Constantes** | UPPER_SNAKE_CASE | `API_URL`, `LIMITE` |

---

## ✅ Checklist de Calidad del Código

- [x] Variables con nombres descriptivos
- [x] Funciones con verbos de acción
- [x] Indentación consistente por archivo
- [x] Comentarios explicativos donde necesario
- [x] camelCase para JavaScript
- [x] kebab-case para CSS
- [x] Sin mezclar tabs y espacios
- [x] Máximo 3-4 niveles de anidamiento
- [x] Nombres en inglés para funciones técnicas
- [x] Coherencia en todo el proyecto

---

**Fecha**: 11 Diciembre 2024  
**Versión**: 5.0  
**Total de ejemplos**: 40 evidencias fotográficas (10 por categoría)
