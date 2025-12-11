# =============================================================================
# Script de ejecución completa de suite de pruebas - InterSkills 5.0 (PowerShell)
# =============================================================================

Write-Host "🧪 ==========================================" -ForegroundColor Cyan
Write-Host "   Suite de Pruebas InterSkills 5.0" -ForegroundColor Cyan
Write-Host "   Ejecutando 5 tipos de pruebas..." -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Verificar que Locust esté instalado
try {
    $locustVersion = locust --version 2>&1
    Write-Host "✅ Locust instalado: $locustVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: Locust no está instalado" -ForegroundColor Red
    Write-Host "   Ejecuta: pip install locust" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# Crear carpeta de resultados si no existe
if (!(Test-Path "results")) {
    New-Item -ItemType Directory -Path "results" | Out-Null
}

# 1. Test de Funcionalidad
Write-Host "📋 [1/5] Ejecutando pruebas de FUNCIONALIDAD..." -ForegroundColor Yellow
locust -f test_funcionalidad.py --headless --users 10 --spawn-rate 2 --run-time 30s --html=results/funcionalidad.html
Write-Host "✅ Funcionalidad completada" -ForegroundColor Green
Write-Host ""

# 2. Test de Rendimiento
Write-Host "⚡ [2/5] Ejecutando pruebas de RENDIMIENTO..." -ForegroundColor Yellow
locust -f test_rendimiento.py --headless --users 50 --spawn-rate 10 --run-time 1m --html=results/rendimiento.html
Write-Host "✅ Rendimiento completado" -ForegroundColor Green
Write-Host ""

# 3. Test de Seguridad
Write-Host "🔒 [3/5] Ejecutando pruebas de SEGURIDAD..." -ForegroundColor Yellow
locust -f test_seguridad.py --headless --users 15 --spawn-rate 5 --run-time 30s --html=results/seguridad.html
Write-Host "✅ Seguridad completada" -ForegroundColor Green
Write-Host ""

# 4. Test de Compatibilidad
Write-Host "🌐 [4/5] Ejecutando pruebas de COMPATIBILIDAD..." -ForegroundColor Yellow
locust -f test_compatibilidad.py --headless --users 8 --spawn-rate 2 --run-time 30s --html=results/compatibilidad.html
Write-Host "✅ Compatibilidad completada" -ForegroundColor Green
Write-Host ""

# 5. Test de Usabilidad
Write-Host "👤 [5/5] Ejecutando pruebas de USABILIDAD..." -ForegroundColor Yellow
locust -f test_usabilidad.py --headless --users 5 --spawn-rate 1 --run-time 30s --html=results/usabilidad.html
Write-Host "✅ Usabilidad completada" -ForegroundColor Green
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "🎉 Suite de pruebas completada exitosamente" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📊 Reportes generados en: .\results\" -ForegroundColor Cyan
Write-Host "   - funcionalidad.html"
Write-Host "   - rendimiento.html"
Write-Host "   - seguridad.html"
Write-Host "   - compatibilidad.html"
Write-Host "   - usabilidad.html"
Write-Host ""
Write-Host "▶️  Abre los reportes con: start results\funcionalidad.html" -ForegroundColor Yellow
