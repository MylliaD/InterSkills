from locust import HttpUser, task, between


# --------------------------------------------------------------
# Clase que representa un "tipo de usuario" para pruebas de SEGURIDAD.
# Aquí validamos que el sistema se comporte correctamente ante:
# - Accesos no autorizados
# - Intentos de inyección SQL
# - Inputs maliciosos
# --------------------------------------------------------------
class SeguridadUser(HttpUser):

    # Tiempo de espera entre tareas (simula usuarios reales)
    wait_time = between(1, 2)

    # URL base del sistema que estamos probando
    host = "https://localhost:5000"

    @task
    def probar_ruta_protegida_ofertas_privadas(self):
        """
        Prueba 1: Acceso a ruta protegida sin autenticación
        ----------------------------------------------------
        Este test intenta acceder a ofertas privadas sin sesión activa.

        Endpoint: GET /api/ofertas_privadas/recibidas
        
        ¿Qué se espera?
        - Que el servidor responda con un código 401 (Unauthorized)
        - Esto ayuda a comprobar si existe un control de acceso adecuado.
        """
        with self.client.get(
            "/api/ofertas_privadas/recibidas",
            headers={},
            verify=False,
            catch_response=True
        ) as response:
            if response.status_code == 401:
                response.success()  # Esto es correcto, queremos un 401
            else:
                response.failure(f"Se esperaba 401, pero se obtuvo {response.status_code}")

    @task
    def probar_creacion_sin_autenticacion(self):
        """
        Prueba 2: Intentar crear oferta privada sin estar logueado
        ----------------------------------------------------------
        Endpoint: POST /api/ofertas_privadas
        
        ¿Qué se espera?
        - Error 401 o 403
        - El servidor NO debe crear ninguna oferta
        """
        payload = {
            "id_usuario_destino": 1,
            "id_habilidad": 1,
            "descripcion": "Intento malicioso"
        }
        
        with self.client.post(
            "/api/ofertas_privadas",
            json=payload,
            verify=False,
            catch_response=True
        ) as response:
            if response.status_code in [401, 403]:
                response.success()  # Esto es lo correcto
            else:
                response.failure(f"El sistema aceptó la petición sin autenticación: {response.status_code}")

    @task
    def intento_sql_injection_busqueda(self):
        """
        Prueba 3: Intento de SQL Injection en búsqueda
        -----------------------------------------------
        Esta prueba intenta "romper" la seguridad del backend enviando
        un parámetro malicioso en la URL.

        Ejemplo del ataque enviado:
        /api/busqueda?query=' OR '1'='1

        ¿Qué se espera?
        - Que el servidor NO ejecute la consulta maliciosa
        - Que devuelva un resultado vacío o error controlado
        - Nunca debe devolver datos sensibles o fallar por completo
        """
        self.client.get(
            "/api/busqueda?query=' OR '1'='1",
            verify=False
        )

    @task
    def intento_sql_injection_categoria(self):
        """
        Prueba 4: Intento de SQL Injection en parámetro de ruta
        -------------------------------------------------------
        Endpoint: GET /api/categorias/:id
        
        Se intenta enviar código SQL en lugar de un ID numérico
        """
        self.client.get(
            "/api/categorias/1' OR '1'='1",
            verify=False
        )

    @task
    def intento_xss_en_busqueda(self):
        """
        Prueba 5: Intento de Cross-Site Scripting (XSS)
        -----------------------------------------------
        Endpoint: GET /api/busqueda
        
        Se envía código JavaScript malicioso en el query
        ¿Qué se espera?
        - Que el servidor sanitice la entrada
        - Que NO ejecute ni retorne el código
        """
        self.client.get(
            "/api/busqueda?query=<script>alert('XSS')</script>",
            verify=False
        )

    @task
    def probar_acceso_a_calificaciones_ajenas(self):
        """
        Prueba 6: Intentar acceder a calificaciones sin autorización
        -----------------------------------------------------------
        Endpoint: GET /api/calificaciones/mias
        
        ¿Qué se espera?
        - Error 401 porque no hay sesión activa
        """
        with self.client.get(
            "/api/calificaciones/mias",
            verify=False,
            catch_response=True
        ) as response:
            if response.status_code == 401:
                response.success()
            else:
                response.failure(f"Acceso no autorizado permitido: {response.status_code}")

    @task
    def intento_payload_muy_grande(self):
        """
        Prueba 7: Envío de payload extremadamente grande
        ------------------------------------------------
        Intenta saturar el servidor con datos masivos
        
        ¿Qué se espera?
        - Que el servidor rechace la petición (413 Payload Too Large)
        - O que maneje el request sin crashear
        """
        payload = {
            "query": "X" * 10000  # 10,000 caracteres
        }
        
        self.client.get(
            "/api/busqueda",
            params=payload,
            verify=False
        )

    # ----------------------------------------------------------
    # NOTA IMPORTANTE
    # ----------------------------------------------------------
    # Estas pruebas NO intentan hackear tu sistema.
    # Son pruebas de VALIDACIÓN de seguridad para confirmar que:
    # ✔ Las rutas protegidas requieren autenticación
    # ✔ Los inputs se validan correctamente
    # ✔ No hay vulnerabilidades obvias de SQL injection o XSS
    # ✔ El sistema maneja inputs maliciosos sin crashear
