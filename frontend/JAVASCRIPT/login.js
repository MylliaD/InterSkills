const API_URL = "https://localhost:5000";

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("loginForm");
    const msg = document.getElementById("loginMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        msg.textContent = "";

        const correo = document.getElementById("correo").value.trim();
        const contrasena = document.getElementById("contrasena").value.trim();

        try {
            const res = await fetch(`${API_URL}/api/autenticacion/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include", // NECESARIO PARA SESIONES
                body: JSON.stringify({ correo, contrasena })
            });

            const data = await res.json();

            if (!res.ok || !data.ok) {
                msg.textContent = data.error || "Credenciales incorrectas";
                return;
            }

            // SI SE REQUIERE 2FA
            if (data.requiere2FA === true) {
                msg.style.color = "blue";
                msg.textContent = "Código enviado al correo. Redirigiendo...";

                setTimeout(() => {
                    window.location.href = "verificar-2fa.html";
                }, 800);

                return;
            }

            // Si no requiere 2FA (tu backend siempre requiere, pero lo dejamos por seguridad)
            msg.style.color = "green";
            msg.textContent = "Inicio de sesión exitoso.";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 800);

        } catch (error) {
            console.error("Error:", error);
            msg.textContent = "No se pudo conectar con el servidor.";
        }
    });
});
