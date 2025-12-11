const API_URL = "https://localhost:5000";


document.addEventListener("DOMContentLoaded", () => {

    // 🔥 Esto asegura que el navegador cargue la cookie antes del submit
    fetch(`${API_URL}/api/autenticacion/sesion`, {
        credentials: "include"
    });

    const form = document.getElementById("codigoForm");
    const msg = document.getElementById("codigoMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        msg.textContent = "";

        const codigo = document.getElementById("codigo").value.trim();

        try {
            const res = await fetch(`${API_URL}/api/autenticacion/verificar-2fa`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",   // 🔥 ESTO ES LO QUE FALTABA
                body: JSON.stringify({ codigo })
            });

            const data = await res.json();
            console.log("RESPUESTA DEL BACKEND:", data);

            if (!res.ok || !data.ok) {
                msg.textContent = data.error || "Código incorrecto.";
                return;
            }

            msg.style.color = "green";
            msg.textContent = "Código correcto. Entrando...";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 800);

        } catch (e) {
            console.error(e);
            msg.textContent = "Error conectando con el servidor.";
        }
    });
});
