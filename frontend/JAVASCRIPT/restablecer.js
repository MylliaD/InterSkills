const API_URL = "https://localhost:5000";


document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("restablecerForm");
    const msg = document.getElementById("restablecerMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        msg.textContent = "";

        const correo = document.getElementById("correoRest").value.trim();
        const codigo = document.getElementById("codigo").value.trim();
        const nuevaContrasena = document.getElementById("nuevaContrasena").value;
        const confirmar = document.getElementById("confirmarContrasena").value;

        if (!correo || !codigo || !nuevaContrasena || !confirmar) {
            msg.style.color = "red";
            msg.textContent = "Completa todos los campos.";
            return;
        }

        if (nuevaContrasena.length < 8) {
            msg.style.color = "red";
            msg.textContent = "La contraseña debe tener al menos 8 caracteres.";
            return;
        }

        if (nuevaContrasena !== confirmar) {
            msg.style.color = "red";
            msg.textContent = "Las contraseñas no coinciden.";
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/autenticacion/restablecer`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ correo, codigo, nuevaContrasena })
            });

            const data = await res.json();

            if (!res.ok || !data.ok) {
                msg.style.color = "red";
                msg.textContent = data.error || "No se pudo restablecer la contraseña.";
                return;
            }

            msg.style.color = "green";
            msg.textContent = "Contraseña actualizada. Redirigiendo al login...";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            console.error(error);
            msg.style.color = "red";
            msg.textContent = "Error conectando con el servidor.";
        }
    });
});
