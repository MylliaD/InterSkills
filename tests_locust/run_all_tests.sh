#!/usr/bin/env bash
# =============================================================================
# Script de ejecución completa de suite de pruebas - InterSkills 5.0
# =============================================================================

echo "🧪 =========================================="
echo "   Suite de Pruebas InterSkills 5.0"
echo "   Ejecutando 5 tipos de pruebas..."
echo "============================================"
echo ""

# Verificar que Locust esté instalado
if ! command -v locust &> /dev/null; then
    echo "❌ Error: Locust no está instalado"
    echo "   Ejecuta: pip install locust"
    exit 1
fi

# Verificar que el servidor esté corriendo
echo "🔍 Verificando servidor en https://localhost:5000..."
if ! curl -k -s https://localhost:5000 > /dev/null; then
    echo "❌ Error: El servidor no responde en https://localhost:5000"
    echo "   Inicia el servidor con: node servidor.js"
    exit 1
fi
echo "✅ Servidor activo"
echo ""

# 1. Test de Funcionalidad
echo "📋 [1/5] Ejecutando pruebas de FUNCIONALIDAD..."
locust -f test_funcionalidad.py --headless --users 10 --spawn-rate 2 --run-time 30s --html=results/funcionalidad.html
echo "✅ Funcionalidad completada"
echo ""

# 2. Test de Rendimiento
echo "⚡ [2/5] Ejecutando pruebas de RENDIMIENTO..."
locust -f test_rendimiento.py --headless --users 50 --spawn-rate 10 --run-time 1m --html=results/rendimiento.html
echo "✅ Rendimiento completado"
echo ""

# 3. Test de Seguridad
echo "🔒 [3/5] Ejecutando pruebas de SEGURIDAD..."
locust -f test_seguridad.py --headless --users 15 --spawn-rate 5 --run-time 30s --html=results/seguridad.html
echo "✅ Seguridad completada"
echo ""

# 4. Test de Compatibilidad
echo "🌐 [4/5] Ejecutando pruebas de COMPATIBILIDAD..."
locust -f test_compatibilidad.py --headless --users 8 --spawn-rate 2 --run-time 30s --html=results/compatibilidad.html
echo "✅ Compatibilidad completada"
echo ""

# 5. Test de Usabilidad
echo "👤 [5/5] Ejecutando pruebas de USABILIDAD..."
locust -f test_usabilidad.py --headless --users 5 --spawn-rate 1 --run-time 30s --html=results/usabilidad.html
echo "✅ Usabilidad completada"
echo ""

echo "============================================"
echo "🎉 Suite de pruebas completada exitosamente"
echo "============================================"
echo ""
echo "📊 Reportes generados en: ./results/"
echo "   - funcionalidad.html"
echo "   - rendimiento.html"
echo "   - seguridad.html"
echo "   - compatibilidad.html"
echo "   - usabilidad.html"
echo ""
