from locust import HttpUser, task, between, SequentialTaskSet


# --------------------------------------------------------------
# FLUJO COMPLETO DE USUARIO - Usando SequentialTaskSet
# --------------------------------------------------------------
# Esta clase representa una SECUENCIA de acciones que un usuario
# real haría en la aplicación. A diferencia de tests aleatorios,
# aquí las tareas se ejecutan EN ORDEN.
# --------------------------------------------------------------
class FlujoCompletoUsuario(SequentialTaskSet):
    """
    Simula el flujo completo de un usuario que:
    1. Entra a la página principal
    2. Busca habilidades
    3. Ve las categorías disponibles
    4. Filtra habilidades por categoría
    5. Ve ofertas públicas
    6. Ve el detalle de una oferta
    """

    @task
    def paso_1_home(self):
        """
        PASO 1: Usuario entra a la aplicación
        Simula la carga inicial de la app
        """
        self.client.get("/", verify=False)

    @task
    def paso_2_ver_categorias(self):
        """
        PASO 2: Usuario consulta las categorías disponibles
        Endpoint: GET /api/categorias
        """
        response = self.client.get("/api/categorias", verify=False)
        
        # Guardamos las categorías para uso posterior
        if response.status_code == 200:
            self.categorias = response.json()

    @task
    def paso_3_buscar_habilidad(self):
        """
        PASO 3: Usuario busca una habilidad específica
        Endpoint: GET /api/busqueda?query=python
        """
        self.client.get("/api/busqueda?query=python", verify=False)

    @task
    def paso_4_ver_habilidades_categoria(self):
        """
        PASO 4: Usuario filtra habilidades por categoría
        Endpoint: GET /api/categoria-habilidad/1
        """
        # Simula que el usuario selecciona la primera categoría
        self.client.get("/api/categoria-habilidad/1", verify=False)

    @task
    def paso_5_ver_ofertas_publicas(self):
        """
        PASO 5: Usuario consulta ofertas públicas disponibles
        Endpoint: GET /api/ofertas_publicas
        """
        response = self.client.get("/api/ofertas_publicas", verify=False)
        
        # Guardamos las ofertas para el siguiente paso
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, dict) and 'ofertas' in data:
                self.ofertas = data['ofertas']

    @task
    def paso_6_ver_detalle_oferta(self):
        """
        PASO 6: Usuario ve el detalle de una oferta específica
        Endpoint: GET /api/ofertas_publicas/:id
        """
        # Si hay ofertas disponibles, consulta la primera
        if hasattr(self, 'ofertas') and len(self.ofertas) > 0:
            primera_oferta_id = self.ofertas[0].get('id_oferta', 1)
            self.client.get(f"/api/ofertas_publicas/{primera_oferta_id}", verify=False)
        else:
            # Si no hay ofertas, consulta un ID genérico
            self.client.get("/api/ofertas_publicas/1", verify=False)

    @task
    def paso_7_ver_todas_habilidades(self):
        """
        PASO 7: Usuario explora el catálogo completo de habilidades
        Endpoint: GET /api/habilidades
        """
        self.client.get("/api/habilidades", verify=False)

    # Este método se llama al finalizar la secuencia
    # SequentialTaskSet ejecuta las tareas una vez y termina
    def on_stop(self):
        """
        Método que se ejecuta cuando el flujo termina
        Aquí puedes agregar limpieza o logging
        """
        pass


# --------------------------------------------------------------
# CLASE PRINCIPAL - Usuario de Usabilidad
# --------------------------------------------------------------
class UsabilidadUser(HttpUser):
    """
    Representa un usuario que realiza flujos completos
    para evaluar la USABILIDAD del sistema.
    
    Usamos SequentialTaskSet para que las acciones
    sigan un orden lógico similar a un usuario real.
    """
    
    # Tiempo de espera entre cada acción para simular un usuario real
    # Un usuario no ejecuta clics de manera inmediata, siempre hay pausas.
    wait_time = between(2, 4)

    # URL base del sistema bajo prueba
    host = "https://localhost:5000"

    # Asociamos el flujo secuencial a este usuario
    tasks = [FlujoCompletoUsuario]


# --------------------------------------------------------------
# FLUJO ALTERNATIVO - Usuario que solo navega sin registrarse
# --------------------------------------------------------------
class FlujoNavegacionSimple(SequentialTaskSet):
    """
    Flujo más simple para usuarios que solo navegan
    sin interactuar profundamente con el sistema
    """

    @task
    def navegar_categorias(self):
        """Consulta categorías"""
        self.client.get("/api/categorias", verify=False)

    @task
    def navegar_ofertas(self):
        """Ve ofertas disponibles"""
        self.client.get("/api/ofertas_publicas", verify=False)

    @task
    def hacer_busqueda_rapida(self):
        """Hace una búsqueda rápida"""
        import random
        queries = ["diseño", "inglés", "programación", "cocina", "yoga"]
        query = random.choice(queries)
        self.client.get(f"/api/busqueda?query={query}", verify=False)


# --------------------------------------------------------------
# Usuario navegador casual
# --------------------------------------------------------------
class NavegadorCasual(HttpUser):
    """
    Usuario que solo navega casualmente sin compromiso profundo
    """
    wait_time = between(3, 6)  # Más pausas, menos intenso
    host = "https://localhost:5000"
    tasks = [FlujoNavegacionSimple]


# --------------------------------------------------------------
# NOTAS SOBRE USABILIDAD
# --------------------------------------------------------------
# Este tipo de prueba es útil para ver cómo el sistema responde
# cuando un usuario real sigue una secuencia lógica de pasos.
#
# Ventajas de SequentialTaskSet:
# ✔ Las tareas se ejecutan en orden
# ✔ Simula flujos realistas de usuario
# ✔ Permite guardar estado entre pasos
# ✔ Detecta problemas en navegación fluida
#
# Diferencias con pruebas normales:
# - Pruebas normales: tareas aleatorias, miden rendimiento
# - Pruebas de usabilidad: flujos ordenados, miden experiencia
