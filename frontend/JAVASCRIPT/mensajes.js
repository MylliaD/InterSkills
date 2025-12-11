const API_URL = "https://localhost:5000";

document.addEventListener("DOMContentLoaded", () => {
    // Verificar sesión para no dejar pasar a gente sin login
    verificarSesionMensajes();

    // Cargar contactos al iniciar
    cargarContactosWhatsApp();
});

async function verificarSesionMensajes() {
    try {
        const res = await fetch(`${API_URL}/api/autenticacion/sesion`, {
            method: "GET",
            credentials: "include"
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
            window.location.href = "login.html";
            return;
        }
        console.log("Sesión válida. Usuario:", data.user);
    } catch (error) {
        console.error("Error verificando sesión:", error);
        window.location.href = "login.html";
    }
}

// ==========================================
// 🟢 LÓGICA DE CONTACTOS WHATSAPP
// ==========================================

async function cargarContactosWhatsApp() {
    const contenedor = document.getElementById("zonaMensajes");
    
    try {
        const res = await fetch(`${API_URL}/api/contacto/whatsapp/mis-contactos`, {
            credentials: "include"
        });
        const data = await res.json();

        if (!data.ok) {
            contenedor.innerHTML = `<p style="color: red; text-align: center;">Error cargando contactos</p>`;
            return;
        }

        const contactos = data.contactos;

        if (contactos.length === 0) {
            contenedor.innerHTML = `
                <div style="text-align: center; padding: 3rem; grid-column: 1/-1;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">📱</div>
                    <p style="color: #666;">Aún no has contactado a nadie por WhatsApp.</p>
                    <p style="font-size: 0.9rem; color: #888;">Visita los perfiles de otros usuarios para iniciar una conversación.</p>
                    <a href="buscar.html" class="btn-primary" style="display: inline-block; margin-top: 1rem; text-decoration: none; width: auto;">Buscar Usuarios</a>
                </div>
            `;
            return;
        }

        let html = "";
        contactos.forEach(c => {
            // Formatear fecha
            const fecha = new Date(c.fecha_contacto).toLocaleDateString("es-ES", {
                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
            });

            // Foto por defecto si no tiene
            const foto = c.foto_perfil || "https://ui-avatars.com/api/?name=" + encodeURIComponent(c.nombre_destino) + "&background=random";

            html += `
                <div class="contact-card">
                    <img src="${API_URL}${foto}" alt="${c.nombre_destino}" class="contact-avatar" onerror="this.src='https://ui-avatars.com/api/?name=${c.nombre_destino}'">
                    <div class="contact-info">
                        <div class="contact-name">${c.nombre_destino}</div>
                        <div class="contact-date">📅 ${fecha}</div>
                        <div style="font-size: 0.85rem; color: #666;">📞 ${c.telefono_destino}</div>
                    </div>
                    <a href="https://wa.me/${c.telefono_destino}" target="_blank" class="btn-wa-mini" title="Abrir WhatsApp">
                        💬
                    </a>
                </div>
            `;
        });

        contenedor.innerHTML = html;

    } catch (error) {
        console.error("Error cargando contactos:", error);
        contenedor.innerHTML = `<p style="text-align: center; color: red;">Error de conexión</p>`;
    }
}
