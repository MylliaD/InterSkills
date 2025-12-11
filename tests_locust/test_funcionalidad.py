from locust import HttpUser, task, between


# --------------------------------------------------------------
# Clase que define un "usuario virtual" para pruebas funcionales.
# Aquí el objetivo NO es medir velocidad, sino verificar que
# los endpoints funcionan correctamente al ser llamados varias veces.
# --------------------------------------------------------------
class FuncionalidadUser(HttpUser):

    # Tiempo de espera entre cada tarea (1 a 3 segundos)
    # Esto simula un usuario real navegando la aplicación.
    wait_time = between(1, 3)

    # Dirección del servidor que vamos a probar.
    # IMPORTANTE: Usamos HTTPS y verificación SSL desactivada (verify=False)
    # porque el servidor usa certificados autofirmados.
    host = "https://localhost:5000"

    # ----------------------------------------------------------
    # PRUEBA 1 – Verificar que se pueden listar categorías
    # ----------------------------------------------------------
    @task
    def test_listar_categorias(self):
        """
        Prueba: Listar todas las categorías disponibles
        Endpoint: GET /api/categorias
        """
        self.client.get("/api/categorias", verify=False)

    # ----------------------------------------------------------
    # PRUEBA 2 – Verificar que se pueden listar habilidades
    # ----------------------------------------------------------
    @task
    def test_listar_habilidades(self):
        """
        Prueba: Listar todas las habilidades
        Endpoint: GET /api/habilidades
        """
        self.client.get("/api/habilidades", verify=False)

    # ----------------------------------------------------------
    # PRUEBA 3 – Verificar que se pueden listar ofertas públicas
    # ----------------------------------------------------------
    @task
    def test_listar_ofertas_publicas(self):
        """
        Prueba: Obtener el listado de ofertas públicas
        Endpoint: GET /api/ofertas_publicas
        """
        self.client.get("/api/ofertas_publicas", verify=False)

    # ----------------------------------------------------------
    # PRUEBA 4 – Verificar búsqueda global
    # ----------------------------------------------------------
    @task
    def test_busqueda_global(self):
        """
        Prueba: Búsqueda global de usuarios/habilidades
        Endpoint: GET /api/busqueda
        """
        self.client.get("/api/busqueda?query=python", verify=False)

    # ----------------------------------------------------------
    # PRUEBA 5 – Verificar obtención de habilidades por categoría
    # ----------------------------------------------------------
    @task
    def test_habilidades_por_categoria(self):
        """
        Prueba: Obtener habilidades de una categoría específica
        Endpoint: GET /api/categoria-habilidad/:id_categoria
        """
        # Obtener habilidades de la categoría 1 (Tecnología)
        self.client.get("/api/categoria-habilidad/1", verify=False)

    # ----------------------------------------------------------
    # PRUEBA 6 – Verificar que el endpoint de sesión responde
    # ----------------------------------------------------------
    @task
    def test_verificar_sesion(self):
        """
        Prueba: Verificar estado de sesión
        Endpoint: GET /api/autenticar/sesion
        Nota: Debería devolver "no autenticado" si no hay sesión
        """
        self.client.get("/api/autenticar/sesion", verify=False)
