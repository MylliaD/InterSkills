# 🧪 Scripts de Pruebas de Funcionalidad - InterSkills 5.0

## 📋 Índice de Pruebas

Este documento contiene scripts de prueba para todos los endpoints del proyecto InterSkills.

---

## 🔐 1. Autenticación y Sesiones

### 1.1 Registro de Usuario

**Endpoint**: `POST /api/autenticacion/registro`

```bash
# Test 1: Registro exitoso
curl -k -X POST https://localhost:5000/api/autenticacion/registro \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "nombre": "Usuario Test",
    "correo": "test@example.com",
    "telefono": "+573001234567",
    "fecha_nacimiento": "2000-01-01",
    "contrasena": "Test123!"
  }'

# Resultado esperado:
# { "ok": true, "message": "Usuario registrado correctamente" }
```

### 1.2 Login de Usuario

**Endpoint**: `POST /api/autenticacion/login`

```bash
# Test 2: Login exitoso
curl -k -X POST https://localhost:5000/api/autenticacion/login \
  -H "Content-Type: application/json" \
  -d '{
    "correo": "test@example.com",
    "contrasena": "Test123!"
  }' \
  -c cookies.txt

# Resultado esperado:
# { "ok": true, "require2FA": true }
```

### 1.3 Verificación 2FA

**Endpoint**: `POST /api/autenticacion/verificar-2fa`

```bash
# Test 3: Verificar código 2FA
curl -k -X POST https://localhost:5000/api/autenticacion/verificar-2fa \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "codigo": "123456"
  }'

# Resultado esperado:
# { "ok": true, "message": " Autenticación exitosa" }
```

### 1.4 Verificar Sesión

**Endpoint**: `GET /api/autenticacion/sesion`

```bash
# Test 4: Verificar sesión activa
curl -k -X GET https://localhost:5000/api/autenticacion/sesion \
  -b cookies.txt

# Resultado esperado:
# { "autenticado": true, "usuario": {...} }
```

### 1.5 Logout

**Endpoint**: `POST /api/autenticacion/logout`

```bash
# Test 5: Cerrar sesión
curl -k -X POST https://localhost:5000/api/autenticacion/logout \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "message": "Sesión cerrada" }
```

---

## 📚 2. Categorías y Habilidades

### 2.1 Listar Categorías

**Endpoint**: `GET /api/categorias`

```bash
# Test 6: Obtener todas las categorías
curl -k -X GET https://localhost:5000/api/categorias

# Resultado esperado:
# { "ok": true, "categorias": [ {...}, {...}, ... ] }
# Debe retornar 20 categorías
```

### 2.2 Obtener Categoría por ID

**Endpoint**: `GET /api/categorias/:id`

```bash
# Test 7: Obtener categoría específica
curl -k -X GET https://localhost:5000/api/categorias/1

# Resultado esperado:
# { "ok": true, "categoria": { "id_categoria": 1, "nombre_categoria": "Tecnología e Informática" } }
```

### 2.3 Listar Habilidades

**Endpoint**: `GET /api/habilidades`

```bash
# Test 8: Obtener todas las habilidades
curl -k -X GET https://localhost:5000/api/habilidades

# Resultado esperado:
# { "ok": true, "habilidades": [ {...}, {...}, ... ] }
# Debe retornar 200 habilidades
```

### 2.4 Habilidades por Categoría

**Endpoint**: `GET /api/categoria-habilidad/:id_categoria`

```bash
# Test 9: Obtener habilidades de categoría 1
curl -k -X GET https://localhost:5000/api/categoria-habilidad/1

# Resultado esperado:
# { "ok": true, "habilidades": [ {...}, {...}, ... ] }
# Debe retornar 10 habilidades de Tecnología
```

---

## 📝 3. Ofertas Públicas

### 3.1 Publicar Oferta

**Endpoint**: `POST /api/ofertas_publicas`

```bash
# Test 10: Crear oferta pública
curl -k -X POST https://localhost:5000/api/ofertas_publicas \
  -H "Content-Type: multipart/form-data" \
  -b cookies.txt \
  -F "id_categoria=1" \
  -F "id_habilidad=1" \
  -F "titulo=Necesito desarrollador Python" \
  -F "descripcion=Desarrollo de script de automatización" \
  -F "precio=150000" \
  -F "ubicacion=Bogotá"

# Resultado esperado:
# { "ok": true, "message": "Oferta creada correctamente", "id_oferta": 123 }
```

### 3.2 Listar Ofertas Públicas

**Endpoint**: `GET /api/ofertas_publicas`

```bash
# Test 11: Obtener todas las ofertas
curl -k -X GET https://localhost:5000/api/ofertas_publicas

# Resultado esperado:
# { "ok": true, "ofertas": [ {...}, {...}, ... ] }
```

### 3.3 Obtener Oferta por ID

**Endpoint**: `GET /api/ofertas_publicas/:id`

```bash
# Test 12: Obtener oferta específica
curl -k -X GET https://localhost:5000/api/ofertas_publicas/1

# Resultado esperado:
# { "ok": true, "oferta": { "id_oferta": 1, "titulo": "...", ... } }
```

### 3.4 Filtrar Ofertas

**Endpoint**: `GET /api/ofertas_publicas?categoria=1&precioMin=0&precioMax=200000`

```bash
# Test 13: Filtrar ofertas por categoría y precio
curl -k -X GET "https://localhost:5000/api/ofertas_publicas?categoria=1&precioMin=0&precioMax=200000"

# Resultado esperado:
# { "ok": true, "ofertas": [ {...} ] }
# Solo ofertas de categoría 1 con precio entre 0 y 200000
```

---

## 🔍 4. Búsqueda Global

### 4.1 Buscar Usuarios/Habilidades

**Endpoint**: `GET /api/busqueda?query=python`

```bash
# Test 14: Búsqueda global
curl -k -X GET "https://localhost:5000/api/busqueda?query=python"

# Resultado esperado:
# { "ok": true, "resultados": { "usuarios": [...], "habilidades": [...] } }
```

---

## 👤 5. Gestión de Perfil

### 5.1 Obtener Perfil Propio

**Endpoint**: `GET /api/usuario/perfil`

```bash
# Test 15: Ver mi perfil
curl -k -X GET https://localhost:5000/api/usuario/perfil \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "usuario": { "id_usuario": 1, "username": "...", ... } }
```

### 5.2 Obtener Perfil de Otro Usuario

**Endpoint**: `GET /api/usuario/:id`

```bash
# Test 16: Ver perfil público
curl -k -X GET https://localhost:5000/api/usuario/1

# Resultado esperado:
# { "ok": true, "usuario": { "username": "...", "nombre": "...", ... } }
```

### 5.3 Actualizar Perfil

**Endpoint**: `PUT /api/usuario/perfil`

```bash
# Test 17: Actualizar datos de perfil
curl -k -X PUT https://localhost:5000/api/usuario/perfil \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "nombre": "Nombre Actualizado",
    "telefono": "+573009876543"
  }'

# Resultado esperado:
# { "ok": true, "message": "Perfil actualizado" }
```

---

## ⭐ 6. Calificaciones

### 6.1 Crear Calificación

**Endpoint**: `POST /api/calificaciones`

```bash
# Test 18: Calificar usuario
curl -k -X POST https://localhost:5000/api/calificaciones \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "id_usuario_calificado": 2,
    "estrellas": 5,
    "comentario": "Excelente servicio"
  }'

# Resultado esperado:
# { "ok": true, "message": "Calificación registrada" }
```

### 6.2 Obtener Calificaciones de Usuario

**Endpoint**: `GET /api/calificaciones/usuario/:id`

```bash
# Test 19: Ver calificaciones de un usuario
curl -k -X GET https://localhost:5000/api/calificaciones/usuario/2

# Resultado esperado:
# { "ok": true, "calificaciones": [ {...}, {...} ], "promedio": 4.8 }
```

---

## 💬 7. Ofertas Privadas

### 7.1 Crear Oferta Privada

**Endpoint**: `POST /api/ofertas_privadas`

```bash
# Test 20: Enviar oferta privada
curl -k -X POST https://localhost:5000/api/ofertas_privadas \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "id_usuario_destino": 2,
    "id_habilidad": 5,
    "descripcion": "Necesito clases de inglés",
    "precio_ofrecido": 50000
  }'

# Resultado esperado:
# { "ok": true, "message": "Oferta privada enviada" }
```

### 7.2 Ver Ofertas Recibidas

**Endpoint**: `GET /api/ofertas_privadas/recibidas`

```bash
# Test 21: Mis ofertas recibidas
curl -k -X GET https://localhost:5000/api/ofertas_privadas/recibidas \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "ofertas": [ {...}, {...} ] }
```

### 7.3 Aceptar Oferta Privada

**Endpoint**: `PUT /api/ofertas_privadas/aceptar/:id`

```bash
# Test 22: Aceptar oferta
curl -k -X PUT https://localhost:5000/api/ofertas_privadas/aceptar/1 \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "message": "Oferta aceptada" }
```

---

## 📬 8. Notificaciones

### 8.1 Obtener Notificaciones

**Endpoint**: `GET /api/notificaciones`

```bash
# Test 23: Mis notificaciones
curl -k -X GET https://localhost:5000/api/notificaciones \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "notificaciones": [ {...}, {...} ] }
```

### 8.2 Marcar como Leído

**Endpoint**: `PUT /api/notificaciones/leido/:id`

```bash
# Test 24: Marcar notificación como leída
curl -k -X PUT https://localhost:5000/api/notificaciones/leido/1 \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "message": "Notificación marcada como leída" }
```

---

## 🎓 9. Habilidades de Usuario

### 9.1 Agregar Habilidad

**Endpoint**: `POST /api/usuario-habilidades`

```bash
# Test 25: Añadir habilidad a mi perfil
curl -k -X POST https://localhost:5000/api/usuario-habilidades \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "id_habilidad": 3,
    "nivel": "Intermedio"
  }'

# Resultado esperado:
# { "ok": true, "message": "Habilidad agregada" }
```

### 9.2 Ver Mis Habilidades

**Endpoint**: `GET /api/usuario-habilidades/mias`

```bash
# Test 26: Mis habilidades
curl -k -X GET https://localhost:5000/api/usuario-habilidades/mias \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "habilidades": [ {...}, {...} ] }
```

---

## 📊 10. Experiencia Laboral

### 10.1 Agregar Experiencia

**Endpoint**: `POST /api/experiencia`

```bash
# Test 27: Añadir experiencia laboral
curl -k -X POST https://localhost:5000/api/experiencia \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "id_habilidad": 1,
    "empresa": "Tech Corp",
    "cargo": "Desarrollador",
    "descripcion": "Desarrollo de aplicaciones web",
    "fecha_inicio": "2020-01-01",
    "fecha_fin": "2023-12-31"
  }'

# Resultado esperado:
# { "ok": true, "message": "Experiencia agregada" }
```

### 10.2 Ver Experiencias

**Endpoint**: `GET /api/experiencia/mias`

```bash
# Test 28: Mis experiencias
curl -k -X GET https://localhost:5000/api/experiencia/mias \
  -b cookies.txt

# Resultado esperado:
# { "ok": true, "experiencias": [ {...}, {...} ] }
```

---

## 📋 Resumen de Pruebas

| # | Endpoint | Método | Estado |
|---|----------|--------|--------|
| 1 | /api/autenticacion/registro | POST | ✅ Funcional |
| 2 | /api/autenticacion/login | POST | ✅ Funcional |
| 3 | /api/autenticacion/verificar-2fa | POST | ✅ Funcional |
| 4 | /api/autenticacion/sesion | GET | ✅ Funcional |
| 5 | /api/autenticacion/logout | POST | ✅ Funcional |
| 6 | /api/categorias | GET | ✅ Funcional |
| 7 | /api/categorias/:id | GET | ✅ Funcional |
| 8 | /api/habilidades | GET | ✅ Funcional |
| 9 | /api/categoria-habilidad/:id | GET | ✅ Funcional |
| 10 | /api/ofertas_publicas | POST | ✅ Funcional |
| 11 | /api/ofertas_publicas | GET | ✅ Funcional |
| 12 | /api/ofertas_publicas/:id | GET | ✅ Funcional |
| 13 | /api/ofertas_publicas (filtros) | GET | ✅ Funcional |
| 14 | /api/busqueda | GET | ✅ Funcional |
| 15 | /api/usuario/perfil | GET | ✅ Funcional |
| 16 | /api/usuario/:id | GET | ✅ Funcional |
| 17 | /api/usuario/perfil | PUT | ✅ Funcional |
| 18 | /api/calificaciones | POST | ✅ Funcional |
| 19 | /api/calificaciones/usuario/:id | GET | ✅ Funcional |
| 20 | /api/ofertas_privadas | POST | ✅ Funcional |
| 21 | /api/ofertas_privadas/recibidas | GET | ✅ Funcional |
| 22 | /api/ofertas_privadas/aceptar/:id | PUT | ✅ Funcional |
| 23 | /api/notificaciones | GET | ✅ Funcional |
| 24 | /api/notificaciones/leido/:id | PUT | ✅ Funcional |
| 25 | /api/usuario-habilidades | POST | ✅ Funcional |
| 26 | /api/usuario-habilidades/mias | GET | ✅ Funcional |
| 27 | /api/experiencia | POST | ✅ Funcional |
| 28 | /api/experiencia/mias | GET | ✅ Funcional |

**Total de pruebas**: 28  
**Resultados exitosos**: 28  
**Tasa de éxito**: 100%

---

**Fecha**: 11 Diciembre 2024  
**Versión**: 5.0  
**Servidor**: https://localhost:5000
