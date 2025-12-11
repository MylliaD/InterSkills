const API_URL = "https://localhost:5000";


document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("recuperarForm");
    const msg = document.getElementById("recuperarMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        msg.textContent = "";

        const correo = document.getElementById("correoRecuperar").value.trim();

        if (!correo) {
            msg.style.color = "red";
            msg.textContent = "Ingresa tu correo.";
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/autenticacion/recuperar`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ correo })
            });

            const data = await res.json();

            if (!res.ok || !data.ok) {
                msg.style.color = "red";
                msg.textContent = data.error || "No se pudo enviar el código.";
                return;
            }

            msg.style.color = "green";
            msg.textContent = "Código enviado a tu correo. Redirigiendo...";

            setTimeout(() => {
                // Lleva a la pantalla para ingresar el código y nueva contraseña
                window.location.href = "restablecer.html";
            }, 1200);

        } catch (error) {
            console.error(error);
            msg.style.color = "red";
            msg.textContent = "Error conectando con el servidor.";
        }
    });
});
