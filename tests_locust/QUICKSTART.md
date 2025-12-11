# 🚀 Guía Rápida - Pruebas con Locust

## ⚡ Instalación Rápida

```bash
# Instalar Locust con pip
pip install locust

# Verificar instalación
locust --version
```

## 🎯 Ejecutar Pruebas

### 1. Modo Interactivo (Recomendado para principiantes)

```bash
cd tests_locust
locust -f test_funcionalidad.py
```

Luego abre en tu navegador: **http://localhost:8089**

Configura:
- **Number of users**: 10
- **Spawn rate**: 2
- Click **Start swarming**

### 2. Modo Headless (Sin interfaz)

```bash
locust -f test_rend imiento.py --headless --users 50 --spawn-rate 5 --run-time 2m
```

### 3. Usando Configuración (Más fácil)

```bash
locust --config=locust.conf -f test_funcionalidad.py
```

### 4. Ejecutar TODAS las pruebas

```bash
locust -f tests_locust
```

## 📊 Qué Revisar en los Resultados

| Métrica | Bueno | Malo |
|---------|-------|------|
| **RPS** (Requests/sec) | > 100 | < 50 |
| **Response Time (median)** | < 200ms | > 1000ms |
| **95%ile** | < 500ms | > 2000ms |
| **Failures** | 0% | > 1% |

## 🧪 Tipos de Prueba Disponibles

| Archivo | Propósito |
|---------|-----------|
| `test_funcionalidad.py` | Verifica que las rutas funcionen |
| `test_rendimiento.py` | Mide velocidad y carga |
| `test_seguridad.py` | Valida acceso no autorizado |
| `test_compatibilidad.py` | Simula diferentes navegadores |
| `test_usabilidad.py` | Flujos completos de usuario |

## ⚠️ Antes de Empezar

1. **Servidor corriendo**:
   ```bash
   cd backend
   node servidor.js
   ```

2. **Verifica que responda**:
   ```
   https://localhost:5000
   ```

3. **Primera prueba ligera**:
   ```bash
   locust -f test_funcionalidad.py --headless --users 5 --spawn-rate 1 --run-time 30s
   ```

## 🎛️ Escenarios Sugeridos

### Prueba Ligera (Desarrollo)
```bash
locust -f test_rendimiento.py --users 10 --spawn-rate 2 --run-time 2m
```

### Prueba Media (Staging)
```bash
locust -f test_rendimiento.py --users 50 --spawn-rate 5 --run-time 5m
```

### Prueba de Estrés
```bash
locust -f test_rendimiento.py --users 200 --spawn-rate 20 --run-time 5m
```

## 📝 Ejemplo de Resultado

```
Name                    # reqs      # fails  |  Avg     Min     Max    Med
------------------------------------------------------------------------
GET /api/categorias       1000     0(0.00%)  |   45      12     234     42
GET /api/habilidades       800     0(0.00%)  |   52      15     198     48
GET /api/ofertas_publicas  600     0(0.00%)  |   78      22     456     65
------------------------------------------------------------------------
Aggregated                2400     0(0.00%)  |   55      12     456     50

RPS: 120
Total requests: 2400
Duration: 20s
```

## 🐛 Solución de Problemas

| Problema | Solución |
|----------|----------|
| "Connection refused" | Verifica que el servidor esté corriendo |
| "SSL Certificate verify failed" | Normal con HTTPS autofirmado |
| Muchos errores 401 | Normal en test_seguridad.py |
| Server muy lento | Reduce número de usuarios |

## 💡 Tips

- Empieza con **pocos usuarios** (5-10)
- Aumenta gradualmente la carga
- Monitorea el servidor durante las pruebas
- Usa base de datos de pruebas, no producción
- Pruebas de estrés pueden ralentizar tu PC

## 📚 Más Información

Ver `README.md` completo para detalles avanzados.

---

**Proyecto**: InterSkills 5.0  
**Última actualización**: Diciembre 2024


pasos para mirar como hacerlo funcionar:
1. entrar a la carpeta tests_locust
2. escribir en la terminaal: pip install locust
3. escribir en la terminal: locust -f test_compatibilidad.py
4. despues escribir el puerto de direcionamiento que aparece en la terminal en el navegador:  http://localhost:8089