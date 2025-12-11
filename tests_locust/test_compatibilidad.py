from locust import HttpUser, task, between


# --------------------------------------------------------------
# Clase que representa un "tipo de usuario" para pruebas de compatibilidad.
# En esta prueba queremos simular usuarios que acceden desde navegadores
# y dispositivos diferentes (Chrome, Firefox, Safari, Android, iOS).
# --------------------------------------------------------------
class CompatibilidadUser(HttpUser):

    # Tiempo de espera entre cada petición.
    # Esto evita bombardear al servidor sin pausas reales.
    wait_time = between(1, 2)

    # Dirección del servidor o API que vamos a probar.
    host = "https://localhost:5000"

    # ----------------------------------------------------------
    # PRUEBA 1 – Simulación de usuario en Google Chrome (Desktop)
    # ----------------------------------------------------------
    @task
    def test_chrome_desktop(self):
        """
        Simula acceso desde Chrome en Windows/Mac
        User-Agent típico de Chrome desktop
        """
        self.client.get(
            "/api/categorias",
            headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 2 – Simulación de usuario en Mozilla Firefox
    # ----------------------------------------------------------
    @task
    def test_firefox(self):
        """
        Simula acceso desde Firefox
        """
        self.client.get(
            "/api/ofertas_publicas",
            headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 3 – Simulación de usuario en Safari (macOS)
    # ----------------------------------------------------------
    @task
    def test_safari_macos(self):
        """
        Simula acceso desde Safari en Mac
        """
        self.client.get(
            "/api/habilidades",
            headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 4 – Simulación de dispositivo Android (Chrome Mobile)
    # ----------------------------------------------------------
    @task
    def test_android_chrome(self):
        """
        Simula acceso desde celular Android con Chrome
        Esto verifica si la aplicación se comporta igual
        cuando el usuario accede desde un dispositivo móvil.
        """
        self.client.get(
            "/api/busqueda?query=python",
            headers={
                "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.6099.43 Mobile Safari/537.36"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 5 – Simulación de iPhone (Safari iOS)
    # ----------------------------------------------------------
    @task
    def test_iphone_safari(self):
        """
        Simula acceso desde iPhone con Safari
        """
        self.client.get(
            "/api/categorias",
            headers={
                "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 6 – Simulación de Tablet Android
    # ----------------------------------------------------------
    @task
    def test_tablet_android(self):
        """
        Simula acceso desde tablet Android
        """
        self.client.get(
            "/api/ofertas_publicas",
            headers={
                "User-Agent": "Mozilla/5.0 (Linux; Android 13; SM-T870) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 7 – Simulación de iPad
    # ----------------------------------------------------------
    @task
    def test_ipad(self):
        """
        Simula acceso desde iPad
        """
        self.client.get(
            "/api/habilidades",
            headers={
                "User-Agent": "Mozilla/5.0 (iPad; CPU OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # PRUEBA 8 – Simulación de Microsoft Edge
    # ----------------------------------------------------------
    @task
    def test_edge(self):
        """
        Simula acceso desde Microsoft Edge
        """
        self.client.get(
            "/api/busqueda?query=diseño",
            headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0"
            },
            verify=False
        )

    # ----------------------------------------------------------
    # NOTA IMPORTANTE
    # ----------------------------------------------------------
    # El User-Agent permite al servidor identificar:
    # - Qué navegador está usando el cliente
    # - Qué sistema operativo
    # - Si es móvil o desktop
    #
    # Algunos servidores adaptan la respuesta según el dispositivo.
    # Estas pruebas verifican que el servidor responde correctamente
    # independientemente del dispositivo del usuario.
    #
    # También ayuda a detectar problemas como:
    # - CSS que no funciona en Safari
    # - JavaScript que falla en móviles
    # - Respuestas diferentes según el navegador

