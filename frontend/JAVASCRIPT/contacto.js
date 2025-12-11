const API_URL = "https://localhost:5000";

document.addEventListener("DOMContentLoaded", () => {
    generarCaptcha();
    configurarFormulario();
});

// ============================
// CAPTCHA SIMPLE
// ============================
let captchaActual = "";

function generarCaptcha() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    captchaActual = Array.from({ length: 5 }, () =>
        chars[Math.floor(Math.random() * chars.length)]
    ).join("");

    const captchaBox = document.getElementById("captcha");
    if (captchaBox) {
        captchaBox.textContent = captchaActual;
    }
}

// ============================
// FORMULARIO
// ============================
function configurarFormulario() {
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("contactoMessage");

    if (!form) {
        console.error("❌ No se encontró el formulario #contactForm");
        return;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();
        const codigo = document.getElementById("codigo").value.trim();

        // VALIDACIÓN CORREO
        const correoValido = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

        if (!correoValido.test(correo)) {
            msg.style.color = "red";
            msg.textContent = "Ingrese un correo válido.";
            return;
        }

        // VALIDACIÓN CAPTCHA
        if (codigo !== captchaActual) {
            msg.style.color = "red";
            msg.textContent = "El código de verificación es incorrecto.";
            generarCaptcha();
            return;
        }

        msg.textContent = "";

        try {
            const res = await fetch(`${API_URL}/api/contacto`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, correo, mensaje })
            });

            const data = await res.json();

            if (!data.ok) {
                msg.style.color = "red";
                msg.textContent = data.error || "Error al enviar el mensaje.";
                return;
            }

            // MOSTRAR MODAL
            document.getElementById("modalExito").style.display = "flex";

            form.reset();
            generarCaptcha();

        } catch (error) {
            console.error(error);
            msg.style.color = "red";
            msg.textContent = "No se pudo enviar el mensaje.";
        }
    });

    // Cerrar modal
    const cerrarModal = document.getElementById("btnCerrarModal");
    if (cerrarModal) {
        cerrarModal.addEventListener("click", () => {
            document.getElementById("modalExito").style.display = "none";
        });
    }
}
