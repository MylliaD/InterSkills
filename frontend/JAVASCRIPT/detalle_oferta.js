// ../../frontend/JAVASCRIPT/detalle_oferta.js
const API_URL = "https://localhost:5000";

let ofertaActual = null;
let usuarioLogueadoId = null;
let habilidadesOferta = []; // habilidades del dueño de la oferta

document.addEventListener("DOMContentLoaded", async () => {
    await cargarUsuario();
    await cargarDetalle();
});

/* ============================================================
   1. Cargar usuario logueado
============================================================ */
async function cargarUsuario() {
    try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
            credentials: "include",
        });

        const data = await res.json();
        console.log("RES /api/auth/me:", data);

        if (data.ok && data.data) {
            usuarioLogueadoId = data.data.id_usuario;
        }
    } catch (e) {
        console.error("Error obteniendo usuario:", e);
    }
}

/* ============================================================
   2. Cargar oferta completa
============================================================ */
async function cargarDetalle() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) return console.error("No llegó el ID de oferta");

    try {
        const res = await fetch(`${API_URL}/api/ofertas_publicas/${id}`);
        const data = await res.json();

        console.log("Detalle oferta:", data);

        if (!data.ok) return alert("Error cargando la oferta");

        ofertaActual = data.data;

        // -------------------
        // Mostrar en pantalla
        // -------------------
        document.getElementById("titulo").textContent = ofertaActual.titulo;
        document.getElementById("descripcion").textContent = ofertaActual.descripcion;
        document.getElementById("precio").textContent =
            ofertaActual.precio ? "$" + Number(ofertaActual.precio).toFixed(2) : "Precio a acordar";
        document.getElementById("ubicacion").textContent =
            ofertaActual.ubicacion ? "📍 " + ofertaActual.ubicacion : "Sin ubicación";

        document.getElementById("nombreUsuario").textContent =
            ofertaActual.nombre_usuario || "Usuario";

        // Habilidad mostrada en la oferta
        if (document.getElementById("habilidad")) {
            let html = "";
            if (ofertaActual.habilidad_ofrecida) {
                html += `<strong>${ofertaActual.habilidad_ofrecida}</strong><br>`;
            }
            const niveles = { 1: "Principiante", 2: "Básico", 3: "Intermedio", 4: "Avanzado", 5: "Experto" };
            if (ofertaActual.nivel_habilidad)
                html += `Nivel: ${niveles[ofertaActual.nivel_habilidad]}<br>`;

            if (ofertaActual.descripcion_habilidad)
                html += ofertaActual.descripcion_habilidad;

            document.getElementById("habilidad").innerHTML = html || "Sin habilidad asociada";
        }

        // ================================
        // Cargar habilidades del ofertante
        // ================================
        await cargarHabilidadesDelOfertante(ofertaActual.id_usuario);

        // Archivos
        mostrarArchivos(ofertaActual.archivos || []);

        // Botones
        prepararBotones();

    } catch (e) {
        console.error("Error:", e);
    }
}

/* ============================================================
   3. Cargar habilidades del usuario dueño de la oferta
============================================================ */
async function cargarHabilidadesDelOfertante(idUsuarioOferta) {
    try {
        const res = await fetch(`${API_URL}/api/usuario-habilidades/usuario/${idUsuarioOferta}`);
        const data = await res.json();

        console.log("Habilidades del ofertante:", data);

        if (data.ok) {
            habilidadesOferta = data.data;
            llenarSelectHabilidades();
        }

    } catch (err) {
        console.error("Error cargando habilidades del ofertante:", err);
    }
}

/* ---------------- Mostrar select en el modal ---------------- */
function llenarSelectHabilidades() {
  const select = document.getElementById("selectHabilidadContra");
  if (!select) return;

  select.innerHTML = `<option value="">Selecciona una habilidad</option>`;

  habilidadesOferta.forEach(h => {
    select.innerHTML += `
      <option value="${h.nombre_habilidad}">${h.nombre_habilidad}</option>
    `;
  });
}

/* ============================================================
   4. Archivos / imágenes
============================================================ */
function mostrarArchivos(lista) {
    const container = document.getElementById("imagenesContainer");

    if (!lista.length) {
        container.innerHTML = "<p class='text-muted'>No se subieron archivos.</p>";
        return;
    }

    container.innerHTML = "";

    lista.forEach(file => {
        const ruta = `${API_URL}${file.ruta}`;
        const ext = file.ruta.split(".").pop().toLowerCase();

        if (["jpg", "jpeg", "png", "webp"].includes(ext)) {
            container.innerHTML += `
                <div class="col-md-4 mb-3">
                    <img src="${ruta}" class="img-preview">
                </div>`;
        } else {
            container.innerHTML += `
                <a href="${ruta}" target="_blank" class="btn btn-outline-primary mt-2">
                    Descargar archivo (${ext})
                </a>`;
        }
    });
}

/* ============================================================
   5. Preparar botones
============================================================ */
function prepararBotones() {
    document.getElementById("btnContactar").onclick = () =>
        alert("💬 Chat pendiente de implementación.");

    document.getElementById("btnAceptar").onclick = () => {
        if (usuarioLogueadoId === ofertaActual.id_usuario)
            return alert("❌ No puedes aceptar tu propia oferta.");

        document.getElementById("modalAceptar").classList.remove("hidden");
    };

    document.getElementById("btnContraOferta").onclick = () => {
        if (usuarioLogueadoId === ofertaActual.id_usuario)
            return alert("❌ No puedes enviar contraoferta a tu propia oferta.");

        document.getElementById("modalContra").classList.remove("hidden");
    };

    document.getElementById("btnConfirmarAceptar").onclick = confirmarAceptarOferta;
    document.getElementById("btnConfirmarContra").onclick = enviarContraOferta;
}

/* ============================================================
   6. Aceptar oferta
============================================================ */
async function confirmarAceptarOferta() {
    const fecha = document.getElementById("fecha_final").value;

    if (!fecha) return alert("Debes elegir una fecha");

    const res = await fetch(`${API_URL}/api/ofertas_publicas/aceptar/${ofertaActual.id_oferta_publica}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fecha_estimada_fin: fecha }),
    });

    const data = await res.json();

    if (!data.ok) return alert("❌ " + data.error);

    alert("✔ Oferta aceptada");
    cerrarModalAceptar();
}

/* ============================================================
   7. Enviar contraoferta
============================================================ */
async function enviarContraOferta() {
  const precio = document.getElementById("precio_contra").value;
  const habilidad = document.getElementById("selectHabilidadContra").value;
  const mensaje = document.getElementById("mensaje_contra").value.trim();

  if (!precio) return alert("Debes ingresar un precio");
  if (!habilidad) return alert("Debes seleccionar una habilidad");

  const payload = {
    precio_nuevo: precio,       // 👈 mismo nombre que en el backend
    habilidad_nueva: habilidad, // 👈 nombre de la habilidad
    descripcion: mensaje        // 👈 mismo nombre que en el backend
  };

  console.log("Enviando contraoferta:", payload);

  const res = await fetch(
    `${API_URL}/api/ofertas_publicas/contraoferta/${ofertaActual.id_oferta_publica}`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  const data = await res.json();
  console.log("Respuesta contraoferta:", data);

  if (!data.ok) return alert("❌ " + data.error);

  alert("✔ Contraoferta enviada");
  cerrarModalContra();
}

/* ============================================================
   8. Cerrar modales
============================================================ */
function cerrarModalAceptar() {
    document.getElementById("modalAceptar").classList.add("hidden");
}
function cerrarModalContra() {
    document.getElementById("modalContra").classList.add("hidden");
}
