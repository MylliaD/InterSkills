// mis_ofertas.js
const API_URL = "https://localhost:5000";

// Función para escapar HTML y prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
    cargarMisPublicaciones();
    cargarOfertasAceptadas();
    
    document.getElementById("btnLogout").addEventListener("click", () => {
        // Lógica de logout
        window.location.href = "login.html";
    });
});

function switchTab(tabId) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    document.querySelector(`button[onclick="switchTab('${tabId}')"]`).classList.add('active');
    document.getElementById(tabId).classList.add('active');
}

async function cargarMisPublicaciones() {
    try {
        const res = await fetch(`${API_URL}/api/ofertas_publicas/mis-ofertas/listar`, {
            credentials: "include"
        });
        const data = await res.json();

        const container = document.getElementById("listaMisPublicaciones");
        container.innerHTML = "";

        if (!data.ok || data.data.length === 0) {
            container.innerHTML = "<p>No has publicado ninguna oferta.</p>";
            return;
        }

        data.data.forEach(oferta => {
            const div = document.createElement("div");
            div.className = "oferta-card";
            
            const tituloEscapado = escapeHtml(oferta.titulo);
            const categoriaEscapada = escapeHtml(oferta.nombre_categoria);
            
            div.innerHTML = `
                <div class="oferta-info">
                    <h3>${tituloEscapado}</h3>
                    <p><strong>Categoría:</strong> ${categoriaEscapada}</p>
                    <p><strong>Precio:</strong> $${oferta.precio || 'A convenir'}</p>
                    <p><strong>Fecha:</strong> ${new Date(oferta.fecha_publicacion).toLocaleDateString()}</p>
                </div>
                <div class="oferta-actions">
                    <a href="detalle_oferta.html?id=${oferta.id_oferta_publica}" class="btn-secondary btn-sm">Ver Detalle</a>
                    <button onclick="verSolicitudes(${oferta.id_oferta_publica}, ${JSON.stringify(oferta.titulo)})" class="btn-primary btn-sm">Ver Solicitudes</button>
                </div>
            `;
            container.appendChild(div);
        });

    } catch (error) {
        console.error("Error cargando mis publicaciones:", error);
    }
}

async function cargarOfertasAceptadas() {
    try {
        const res = await fetch(`${API_URL}/api/ofertas_publicas/mis-ofertas-aceptadas/listar`, {
            credentials: "include"
        });
        const data = await res.json();

        const container = document.getElementById("listaAceptadas");
        container.innerHTML = "";

        if (!data.ok || data.data.length === 0) {
            container.innerHTML = "<p>No tienes ofertas aceptadas.</p>";
            return;
        }

        data.data.forEach(item => {
            const div = document.createElement("div");
            div.className = "oferta-card";
            
            const tituloEscapado = escapeHtml(item.titulo);
            const nombreEscapado = escapeHtml(item.nombre_publicador);
            
            div.innerHTML = `
                <div class="oferta-info">
                    <h3>${tituloEscapado}</h3>
                    <p><strong>Publicado por:</strong> ${nombreEscapado}</p>
                    <p><strong>Fecha Aceptación:</strong> ${new Date(item.fecha_aceptacion).toLocaleDateString()}</p>
                    <span class="badge badge-accepted">Aceptada</span>
                </div>
                <div class="oferta-actions">
                    <a href="detalle_oferta.html?id=${item.id_oferta_publica}" class="btn-secondary btn-sm">Ver Oferta</a>
                    <button onclick="contactarUsuario(${item.id_usuario_publicador})" class="btn-primary btn-sm">Contactar</button>
                </div>
            `;
            container.appendChild(div);
        });

    } catch (error) {
        console.error("Error cargando ofertas aceptadas:", error);
    }
}

async function verSolicitudes(idOferta, tituloOferta) {
    switchTab('solicitudes');
    const container = document.getElementById("listaSolicitudes");
    container.innerHTML = `<h3>Solicitudes para: ${tituloOferta}</h3><p>Cargando...</p>`;

    try {
        const res = await fetch(`${API_URL}/api/ofertas_publicas/${idOferta}/contraofertas`, {
            credentials: "include"
        });
        const data = await res.json();

        container.innerHTML = `<h3>Solicitudes para: ${tituloOferta}</h3>`;

        if (!data.ok || data.data.length === 0) {
            container.innerHTML += "<p>No hay contraofertas para esta publicación.</p>";
            return;
        }

        data.data.forEach(contra => {
            const div = document.createElement("div");
            div.className = "oferta-card";
            // Asumiendo que 'estado' existe o lo manejamos visualmente
            const estado = contra.estado || 'pendiente'; 
            
            div.innerHTML = `
                <div class="oferta-info">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <img src="${contra.foto_perfil || '../img/default-user.png'}" style="width:40px; height:40px; border-radius:50%;">
                        <div>
                            <h4>${contra.nombre_postulante}</h4>
                            <p>Propone: $${contra.precio_nuevo}</p>
                            <p><i>"${contra.descripcion || ''}"</i></p>
                        </div>
                    </div>
                </div>
                <div class="oferta-actions">
                    ${estado === 'pendiente' ? `
                        <button onclick="aceptarContraoferta(${contra.id_contraoferta})" class="btn-success btn-sm">Aceptar</button>
                        <button onclick="rechazarContraoferta(${contra.id_contraoferta})" class="btn-danger btn-sm">Rechazar</button>
                    ` : `<span class="badge badge-${estado === 'aceptado' ? 'accepted' : 'rejected'}">${estado}</span>`}
                </div>
            `;
            container.appendChild(div);
        });

    } catch (error) {
        console.error("Error cargando solicitudes:", error);
        container.innerHTML += "<p>Error al cargar solicitudes.</p>";
    }
}

async function rechazarContraoferta(idContra) {
    if(!confirm("¿Estás seguro de rechazar esta contraoferta?")) return;

    try {
        const res = await fetch(`${API_URL}/api/ofertas_publicas/contraoferta/${idContra}/rechazar`, {
            method: 'PUT',
            credentials: 'include'
        });
        const data = await res.json();

        if (data.ok) {
            alert("Contraoferta rechazada");
            // Recargar la lista actual (sería ideal saber el ID de la oferta padre, pero por simplicidad recargamos la pestaña o pedimos al usuario que vuelva a seleccionar)
            // Como no tengo el ID de la oferta aquí fácil, voy a recargar la página o limpiar.
            // Mejor: eliminar el elemento del DOM.
            // Por ahora, alert y reload.
            location.reload(); 
        } else {
            alert("Error: " + data.error);
        }
    } catch (error) {
        console.error(error);
        alert("Error al procesar solicitud");
    }
}

// TODO: Implementar aceptarContraoferta (requiere lógica backend adicional si es diferente a aceptar oferta normal)
// Por ahora el backend tiene /aceptar/:id (id de oferta pública).
// Aceptar una contraoferta implica actualizar la oferta pública con el precio de la contraoferta y el usuario ganador.
// Eso requeriría un endpoint específico o lógica extra.
// El usuario pidió "mirar las contraofertas, las ofertas aceptadas, las ofertas negativas".
// Voy a dejar el botón de Aceptar como placeholder o implementarlo si tengo tiempo.
// Dado el plan, me centré en "Rechazar". "Aceptar" ya existía para la oferta general.
// Si acepto una contraoferta, es básicamente aceptar al usuario que la hizo con ese precio.
function aceptarContraoferta(idContra) {
    alert("Funcionalidad de aceptar contraoferta específica pendiente de backend específico. Puedes aceptar la oferta general desde el detalle.");
}

function contactarUsuario(idUsuario) {
    // Redirigir a perfil o abrir modal de contacto
    window.location.href = `perfil.html?id=${idUsuario}`;
}
