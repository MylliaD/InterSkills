const API_URL = "https://localhost:5000";

// ======================================
// Estado de paginación
// ======================================
let paginaActual = 1;
const LIMITE = 15;
let cargando = false;
let hayMas = true;

// ======================================
// Filtros activos
// ======================================
let filtroEstado = null;   // "leidas" | "no-leidas" | null
let filtroTipo = null;     // "seguridad" | "alerta" | "mensaje" | "logro" | null
let filtroFecha = null;    // "hoy" | "ayer" | "semana" | "antiguas" | null

// ======================================
// Inicialización
// ======================================
document.addEventListener("DOMContentLoaded", () => {
    cargarNotificaciones(true);

    document.getElementById("btnMarcarTodas").addEventListener("click", marcarTodas);
    document.getElementById("btnEliminarTodas").addEventListener("click", eliminarTodas);

    // Manejo de chips de filtro
    activarFiltros();

    // Scroll infinito
    window.addEventListener("scroll", () => {
        const cercaDelFinal = window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;
        if (cercaDelFinal) {
            cargarNotificaciones(false);
        }
    });
});

// ======================================
// Activar chips de filtros
// ======================================
function activarFiltros() {
    const chips = document.querySelectorAll(".chip");

    chips.forEach(chip => {
        chip.addEventListener("click", () => {

            const grupo = chip.dataset.grupo;
            const valor = chip.dataset.valor;

            // Desactivar otros chips del mismo grupo
            chips.forEach(c => {
                if (c.dataset.grupo === grupo && c !== chip) c.classList.remove("activo");
            });

            // Toggle del chip presionado
            chip.classList.toggle("activo");

            // Aplicar o quitar filtro
            if (chip.classList.contains("activo")) {
                if (grupo === "estado") filtroEstado = valor;
                if (grupo === "tipo") filtroTipo = valor;
                if (grupo === "fecha") filtroFecha = valor;
            } else {
                if (grupo === "estado") filtroEstado = null;
                if (grupo === "tipo") filtroTipo = null;
                if (grupo === "fecha") filtroFecha = null;
            }

            // Recargar desde cero
            cargarNotificaciones(true);
        });
    });
}

// ======================================
// Iconos según tipo
// ======================================
function iconoPorTipo(tipo) {
    switch ((tipo || "").toLowerCase()) {
        case "seguridad": return "🔐";
        case "alerta": return "⚠️";
        case "mensaje": return "📩";
        case "logro": return "⭐";
        default: return "🔔";
    }
}

// ======================================
// Agrupar por fecha
// ======================================
function agruparPorFecha(lista) {
    const grupos = { hoy: [], ayer: [], semana: [], antiguas: [] };

    const hoy = new Date();
    const ayer = new Date(Date.now() - 86400000);

    lista.forEach(n => {
        const fecha = new Date(n.fecha);
        const diffDias = (hoy - fecha) / (1000 * 60 * 60 * 24);

        if (fecha.toDateString() === hoy.toDateString()) grupos.hoy.push(n);
        else if (fecha.toDateString() === ayer.toDateString()) grupos.ayer.push(n);
        else if (diffDias <= 7) grupos.semana.push(n);
        else grupos.antiguas.push(n);
    });

    return grupos;
}

// ======================================
// Render de una notificación
// ======================================
function renderNotificacion(n) {
    return `
        <div class="notificacion ${n.leido ? "notificacion-leida" : ""}"
             onclick="handleClickNotificacion(${n.id_notificacion}, ${n.leido})">

            <div class="notificacion-icon">${iconoPorTipo(n.tipo)}</div>

            <div class="notificacion-texto">
                <strong>${n.tipo || "Notificación"}</strong><br>
                <span>${n.mensaje}</span>
                <div class="notificacion-fecha">${n.fecha}</div>

                ${
                    n.enlace
                        ? `<a href="${n.enlace}" class="noti-link" target="_blank" onclick="event.stopPropagation()">Ver más →</a>`
                        : ""
                }
            </div>

            <div class="notificacion-acciones" onclick="event.stopPropagation()">
                ${
                    n.leido
                        ? `<span class="leida-tag">Leída</span>`
                        : `<button onclick="marcarLeida(${n.id_notificacion})" class="btn-mini btn-leer">Marcar leída</button>`
                }
                <button onclick="eliminarNotificacion(${n.id_notificacion})"
                        class="btn-mini btn-eliminar">✖</button>
            </div>
        </div>
    `;
}

// ======================================
// Render de grupos (hoy/ayer/semana/etc)
// ======================================
function renderGrupo(titulo, items) {
    if (items.length === 0) return "";
    return `
        <h3 class="grupo-titulo">${titulo}</h3>
        ${items.map(n => renderNotificacion(n)).join("")}
    `;
}

// ======================================
// Cargar notificaciones con filtros + paginación
// ======================================
async function cargarNotificaciones(reset = false) {
    const cont = document.getElementById("listaNotificaciones");

    if (reset) {
        paginaActual = 1;
        hayMas = true;
        cont.innerHTML = "";
    }

    if (cargando || !hayMas) return;
    cargando = true;

    try {
        // Construir parámetros dinámicos
        const params = new URLSearchParams({
            page: paginaActual,
            limit: LIMITE
        });

        if (filtroEstado) params.append("estado", filtroEstado);
        if (filtroTipo) params.append("tipo", filtroTipo);
        if (filtroFecha) params.append("fecha", filtroFecha);

        const res = await fetch(
            `${API_URL}/api/notificaciones/paginado?${params.toString()}`,
            { credentials: "include" }
        );

        const data = await res.json();

        if (!data.ok) {
            if (paginaActual === 1) {
                cont.innerHTML = `<p class="sin-notificaciones">Error cargando notificaciones.</p>`;
            }
            cargando = false;
            return;
        }

        const lista = data.notificaciones;

        if (lista.length === 0 && paginaActual === 1) {
            cont.innerHTML = `<p class="sin-notificaciones">No tienes notificaciones.</p>`;
            hayMas = false;
            cargando = false;
            return;
        }

        if (lista.length === 0) {
            hayMas = false;
            cargando = false;
            return;
        }

        // Render por grupos de fecha
        const grupos = agruparPorFecha(lista);
        const html = `
            ${renderGrupo("Hoy", grupos.hoy)}
            ${renderGrupo("Ayer", grupos.ayer)}
            ${renderGrupo("Esta semana", grupos.semana)}
            ${renderGrupo("Más antiguas", grupos.antiguas)}
        `;

        cont.insertAdjacentHTML("beforeend", html);

        paginaActual++;
        hayMas = paginaActual <= data.totalPaginas;

    } catch (error) {
        console.error("Error obteniendo notificaciones:", error);
    }

    cargando = false;
}

// ======================================
// Acciones de notificaciones
// ======================================
function handleClickNotificacion(id, leido) {
    if (!leido) marcarLeida(id);
}

async function marcarLeida(id) {
    try {
        await fetch(`${API_URL}/api/notificaciones/leido/${id}`, {
            method: "PUT",
            credentials: "include"
        });
        cargarNotificaciones(true);
        if (window.cargarContadorNotificaciones) cargarContadorNotificaciones();
    } catch (e) {
        console.error("Error marcando como leída:", e);
    }
}

async function eliminarNotificacion(id) {
    if (!confirm("¿Eliminar esta notificación?")) return;

    try {
        await fetch(`${API_URL}/api/notificaciones/eliminar/${id}`, {
            method: "DELETE",
            credentials: "include"
        });
        cargarNotificaciones(true);
        if (window.cargarContadorNotificaciones) cargarContadorNotificaciones();
    } catch (e) {
        console.error("Error eliminando notificación:", e);
    }
}

async function marcarTodas() {
    if (!confirm("¿Marcar TODAS como leídas?")) return;

    try {
        await fetch(`${API_URL}/api/notificaciones/leido-todas`, {
            method: "PUT",
            credentials: "include"
        });
        cargarNotificaciones(true);
        if (window.cargarContadorNotificaciones) cargarContadorNotificaciones();
    } catch (e) {
        console.error("Error marcando todas:", e);
    }
}

async function eliminarTodas() {
    if (!confirm("¿Eliminar TODAS las notificaciones?")) return;

    try {
        await fetch(`${API_URL}/api/notificaciones/eliminar-todas`, {
            method: "DELETE",
            credentials: "include"
        });
        cargarNotificaciones(true);
        if (window.cargarContadorNotificaciones) cargarContadorNotificaciones();
    } catch (e) {
        console.error("Error eliminando todas:", e);
    }
}
