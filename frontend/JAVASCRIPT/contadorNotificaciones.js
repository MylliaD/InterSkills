document.addEventListener("DOMContentLoaded", cargarContadorNotificaciones);

async function cargarContadorNotificaciones() {
    const badge = document.getElementById("contadorNoti");
    if (!badge) return;

    try {
        const res = await fetch(`${API_URL}/api/notificaciones`, {
            credentials: "include"
        });

        const data = await res.json();
        if (!data.ok) return;

        const noLeidas = data.notificaciones.filter(n => n.leido === 0).length;

        if (noLeidas > 0) {
            badge.textContent = noLeidas;
            badge.classList.remove("hidden");
        } else {
            badge.classList.add("hidden");
        }

    } catch (e) {
        console.error("Error cargando contador:", e);
    }
}