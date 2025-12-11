from locust import HttpUser, task, between


# --------------------------------------------------------------
# Clase que define un usuario virtual para realizar PRUEBAS
# DE RENDIMIENTO (performance testing).
#
# En este tipo de pruebas queremos observar:
# - cuántas solicitudes por segundo soporta el servidor
# - cuánto tardan los endpoints en responder (latencia)
# - si el servidor se cae bajo carga (errores o fallos)
# - si el tiempo de respuesta aumenta cuando hay muchos usuarios
# --------------------------------------------------------------
class RendimientoUser(HttpUser):

    # Tiempo de espera MUY corto entre solicitudes (0.5 a 1 segundo).
    # Esto permite generar alta carga sobre el servidor y medir su límite.
    wait_time = between(0.5, 1)

    # Dirección del servidor que queremos probar.
    # IMPORTANTE: Este servidor usa HTTPS con certificados autofirmados
    host = "https://localhost:5000"

    # ----------------------------------------------------------
    # PRUEBA DE RENDIMIENTO – Endpoint de categorías
    # ----------------------------------------------------------
    @task(3)  # peso 3 - se ejecuta 3 veces más que otros
    def stress_categorias(self):
        """
        Prueba de estrés en el endpoint más usado
        Endpoint: GET /api/categorias
        
        LO QUE MEDIMOS AQUÍ:
        ✔ Tiempo promedio de respuesta
        ✔ Tiempos mínimos y máximos
        ✔ Percentiles (95%ile, 99%ile)
        ✔ Fallos bajo alta concurrencia
        ✔ Requests per second (RPS)
        """
        self.client.get("/api/categorias", verify=False)

    # ----------------------------------------------------------
    # PRUEBA DE RENDIMIENTO – Ofertas públicas (con imágenes)
    # ----------------------------------------------------------
    @task(2)  # peso 2
    def stress_ofertas_publicas(self):
        """
        Prueba de estrés en endpoint con más datos
        Endpoint: GET /api/ofertas_publicas
        
        Este endpoint es más pesado porque:
        - Incluye imágenes
        - Hace JOINs en la base de datos
        - Retorna más información
        """
        self.client.get("/api/ofertas_publicas", verify=False)

    # ----------------------------------------------------------
    # PRUEBA DE RENDIMIENTO – Búsqueda global
    # ----------------------------------------------------------
    @task(2)  # peso 2
    def stress_busqueda(self):
        """
        Prueba de búsqueda con diferentes queries
        Endpoint: GET /api/busqueda
        
        Varía los términos de búsqueda para simular usuarios reales
        """
        queries = ["python", "diseño", "inglés", "cocina", "yoga"]
        import random
        query = random.choice(queries)
        self.client.get(f"/api/busqueda?query={query}", verify=False)

    # ----------------------------------------------------------
    # PRUEBA DE RENDIMIENTO – Habilidades
    # ----------------------------------------------------------
    @task(1)  # peso 1
    def stress_habilidades(self):
        """
        Prueba de lista de habilidades
        Endpoint: GET /api/habilidades
        """
        self.client.get("/api/habilidades", verify=False)

    # ----------------------------------------------------------
    # PRUEBA DE RENDIMIENTO – Habilidades por categoría
    # ----------------------------------------------------------
    @task(1)  # peso 1
    def stress_habilidades_categoria(self):
        """
        Prueba de habilidades filtradas por categoría
        Endpoint: GET /api/categoria-habilidad/:id
        """
        import random
        categoria_id = random.randint(1, 20)  # 20 categorías
        self.client.get(f"/api/categoria-habilidad/{categoria_id}", verify=False)

    # ----------------------------------------------------------
    # NOTA IMPORTANTE SOBRE PESOS DE TAREAS
    # ----------------------------------------------------------
    # Los números @task(3), @task(2), @task(1) son "pesos".
    # Si task_A tiene peso 3 y task_B tiene peso 1:
    # - task_A se ejecutará 3 veces más frecuentemente
    # 
    # Esto permite simular patrones de uso realistas:
    # - Los usuarios consultan categorías MÁS frecuentemente
    # - Las búsquedas son menos frecuentes
    # - Esto genera carga realista en el servidor
