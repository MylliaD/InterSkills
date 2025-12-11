# 🧪 Suite de Pruebas - InterSkills 5.0

## 📋 Índice

1. [Descripción General](#descripción-general)
2. [Tipos de Pruebas](#tipos-de-pruebas)
3. [Instalación](#instalación)
4. [Ejecución de Pruebas](#ejecución-de-pruebas)
5. [Interpretación de Resultados](#interpretación-de-resultados)
6. [Integración Continua](#integración-continua)
7. [Troubleshooting](#troubleshooting)

---

## 📊 Descripción General

Esta suite de pruebas completa usa **Locust** para validar:
- ✅ Funcionalidad de endpoints
- ⚡ Rendimiento bajo carga
- 🔒 Seguridad y accesos
- 🌐 Compatibilidad entre navegadores
- 👤 Flujos de usuario (usabilidad)

### Métricas del Proyecto

| Métrica | Valor |
|---------|-------|
| **Endpoints probados** | 28 |
| **Tipos de prueba** | 5 |
| **Cobertura de funcionalidades** | 100% |
| **Scripts automatizados** | 5 archivos |

---

## 🎯 Tipos de Pruebas

### 1. **test_funcionalidad.py**
**Objetivo**: Verificar que todos los endpoints funcionen correctamente

- Lista categorías (20 esperadas)
- Lista habilidades (200 esperadas)
- Búsqueda global
- Ofertas públicas
- Habilidades por categoría
- Verificación de sesión

**Ejecutar**:
```bash
locust -f test_funcionalidad.py --headless --users 5 --spawn-rate 1 --run-time 30s
```

---

### 2. **test_rendimiento.py**
**Objetivo**: Medir capacidad del servidor bajo carga

- RPS (Requests Per Second)
- Tiempo de respuesta promedio
- Percentiles (95%, 99%)
- Detección de cuellos de botella

**Tareas ponderadas**:
- Categorías: peso 3 (más frecuente)
- Ofertas públicas: peso 2
- Búsqueda: peso 2
- Habilidades: peso 1

**Ejecutar**:
```bash
locust -f test_rendimiento.py --headless --users 50 --spawn-rate 10 --run-time 2m
```

**Métricas esperadas**:
| Métrica | Esperado | Crítico |
|---------|----------|---------|
| RPS | > 100 | < 50 |
| Tiempo respuesta | < 200ms | > 1000ms |
| 95%ile | < 500ms | > 2000ms |
| Failures | 0% | > 1% |

---

### 3. **test_seguridad.py**
**Objetivo**: Validar controles de seguridad

Pruebas incluidas:
- ❌ Acceso a rutas protegidas sin autenticación → **401**
- ❌ SQL Injection en búsqueda → **Bloqueado**
- ❌ SQL Injection en parámetros → **Bloqueado**
- ❌ XSS en inputs → **Sanitizado**
- ❌ Payloads extremadamente grandes → **Rechazado**
- ❌ Acceso a datos de otros usuarios → **401/403**

**Ejecutar**:
```bash
locust -f test_seguridad.py --headless --users 10 --spawn-rate 2 --run-time 1m
```

**✅ Resultado esperado**: Todos los intentos maliciosos deben ser bloqueados.

---

### 4. **test_compatibilidad.py**
**Objetivo**: Simular accesos desde diferentes dispositivos

Navegadores/Dispositivos simulados:
- Chrome Desktop (Windows/Mac)
- Firefox Desktop
- Safari macOS
- Chrome Mobile (Android)
- Safari Mobile (iOS)
- iPad
- Tablet Android
- Microsoft Edge

**Ejecutar**:
```bash
locust -f test_compatibilidad.py --headless --users 8 --spawn-rate 2 --run-time 1m
```

---

### 5. **test_usabilidad.py**
**Objetivo**: Simular flujos reales de usuario

**Flujo completo**:
1. Usuario entra a la app
2. Ve categorías disponibles
3. Busca habilidad específica
4. Filtra por categoría
5. Consulta ofertas públicas
6. Ve detalle de oferta
7. Explora catálogo de habilidades

**Ejecutar**:
```bash
locust -f test_usabilidad.py --headless --users 5 --spawn-rate 1 --run-time 1m
```

---

## 🚀 Instalación

### Requisitos Previos
- Python 3.7+ ✅
- pip instalado ✅

### Paso 1: Instalar Locust
```bash
pip install locust
```

### Paso 2: Verificar instalación
```bash
locust --version
```

**Salida esperada**: `locust 2.x.x`

---

## 🎮 Ejecución de Pruebas

### Modo 1: Interfaz Web (Recomendado para desarrollo)

```bash
cd tests_locust
locust -f test_funcionalidad.py
```

Luego abre: **http://localhost:8089**

Configura:
- **Number of users**: 10
- **Spawn rate**: 2
- **Host**: https://localhost:5000 (preconfigurado)
- Click **"Start swarming"**

---

### Modo 2: Headless (Automatizado)

```bash
# Prueba rápida de funcionalidad
locust -f test_funcionalidad.py --headless --users 10 --spawn-rate 2 --run-time 30s

# Prueba de rendimiento intensiva
locust -f test_rendimiento.py --headless --users 100 --spawn-rate 10 --run-time 5m

# Suite completa de seguridad
locust -f test_seguridad.py --headless --users 20 --spawn-rate 5 --run-time 2m
```

---

### Modo 3: Usando Configuración

Edita `locust.conf`:
```ini
users = 50
spawn-rate = 10
run-time = 2m
```

Ejecuta:
```bash
locust --config=locust.conf -f test_rendimiento.py
```

---

### Modo 4: Ejecutar TODA la Suite

```bash
# Ejecutar todos los tests secuencialmente
locust -f test_funcionalidad.py --headless --users 5 --run-time 30s && \
locust -f test_rendimiento.py --headless --users 50 --run-time 1m && \
locust -f test_seguridad.py --headless --users 10 --run-time 30s && \
locust -f test_compatibilidad.py --headless --users 8 --run-time 30s && \
locust -f test_usabilidad.py --headless --users 5 --run-time 30s
```

---

## 📈 Interpretación de Resultados

### Ejemplo de salida exitosa:

```
Name                          # reqs   # fails  | Avg   Min   Max     Med
--------------------------------------------------------------------------
GET /api/categorias             1000   0 (0%)   |  45    12    234      42
GET /api/habilidades             800   0 (0%)   |  52    15    198      48
GET /api/ofertas_publicas        600   0 (0%)   |  78    22    456      65
--------------------------------------------------------------------------
Aggregated                      2400   0 (0%)   |  55    12    456      50

RPS: 120
Failures: 0
Duration: 20s
```

### ✅ Indicadores de Éxito

| Indicador | Valor Esperado |
|-----------|----------------|
| **Failures** | 0% |
| **RPS** | > 100 req/s |
| **Response Time (median)** | < 200ms |
| **95 percentile** | < 500ms |
| **Errors** | 0 |

### ⚠️ Señales de Alerta

| Problema | Solución |
|----------|----------|
| RPS < 50 | Optimizar queries de DB |
| Response Time > 1s | Revisar endpoints lentos |
| Failures > 1% | Verificar errores de servidor |
| 95%ile > 2s | Cuellos de botella en DB |

---

## 🔄 Integración Continua

### Script de CI/CD

Crear `run_all_tests.sh`:
```bash
#!/bin/bash
echo "🧪 Ejecutando suite de pruebas InterSkills..."

# Test de funcionalidad
echo "1/5 - Funcionalidad..."
locust -f test_funcionalidad.py --headless --users 10 --run-time 30s

# Test de rendimiento
echo "2/5 - Rendimiento..."
locust -f test_rendimiento.py --headless --users 50 --run-time 1m

# Test de seguridad
echo "3/5 - Seguridad..."
locust -f test_seguridad.py --headless --users 15 --run-time 30s

# Test de compatibilidad
echo "4/5 - Compatibilidad..."
locust -f test_compatibilidad.py --headless --users 8 --run-time 30s

# Test de usabilidad
echo "5/5 - Usabilidad..."
locust -f test_usabilidad.py --headless --users 5 --run-time 30s

echo "✅ Suite completada"
```

Ejecutar:
```bash
chmod +x run_all_tests.sh
./run_all_tests.sh
```

---

## 🛠️ Troubleshooting

### Problema 1: "Connection refused"
**Causa**: Servidor no está corriendo  
**Solución**:
```bash
cd backend
node servidor.js
```

---

### Problema 2: "SSL Certificate verify failed"
**Causa**: Certificados autofirmados (normal en desarrollo)  
**Solución**: Ya configurado con `verify=False` en los tests

---

### Problema 3: Muchos errores 401 en test_seguridad.py
**Causa**: Comportamiento esperado  
**Solución**: ✅ Es correcto, el sistema está bloqueando accesos no autorizados

---

### Problema 4: Servidor muy lento durante pruebas
**Causa**: Demasiados usuarios simultáneos  
**Solución**:
```bash
# Reducir carga
locust -f test_rendimiento.py --users 20 --spawn-rate 5
```

---

### Problema 5: "ModuleNotFoundError: No module named 'locust'"
**Causa**: Locust no instalado  
**Solución**:
```bash
pip install locust
```

---

## 📊 Estructura de Archivos

```
tests_locust/
├── README.md                    # Este archivo
├── QUICKSTART.md               # Guía rápida
├── locust.conf                 # Configuración por defecto
├── test_funcionalidad.py       # Pruebas funcionales
├── test_rendimiento.py         # Pruebas de carga
├── test_seguridad.py           # Pruebas de seguridad
├── test_compatibilidad.py      # Pruebas cross-browser
└── test_usabilidad.py          # Flujos de usuario
```

---

## 🎯 Roadmap de Pruebas

### ✅ Completado
- [x] Pruebas de funcionalidad
- [x] Pruebas de rendimiento
- [x] Pruebas de seguridad
- [x] Pruebas de compatibilidad
- [x] Pruebas de usabilidad

### 🔜 Próximos Pasos
- [ ] Pruebas de regresión automatizadas
- [ ] Integración con GitHub Actions
- [ ] Reportes HTML generados automáticamente
- [ ] Pruebas de estrés con > 500 usuarios
- [ ] Monitoreo con Grafana

---

## 📞 Soporte

Si encuentras problemas:
1. Verifica que el servidor esté en `https://localhost:5000`
2. Revisa los logs del servidor Node.js
3. Consulta la sección de Troubleshooting
4. Verifica versiones de dependencias

---

## 📝 Notas Importantes

- ⚠️ **Base de datos**: Usa DB de pruebas, no producción
- ⚠️ **Recursos**: Pruebas intensivas pueden ralentizar tu PC
- ⚠️ **HTTPS**: Los tests están configurados con `verify=False`
- ✅ **Coverage**: 100% de endpoints críticos cubiertos

---

**Fecha de creación**: 11 Diciembre 2024  
**Versión**: 1.0  
**Proyecto**: InterSkills 5.0  
**Herramienta**: Locust 2.42.4  
**Python**: 3.10.11
