const API_URL = "https://localhost:5000";

// =========================
// INICIO
// =========================
document.addEventListener("DOMContentLoaded", () => {
    cargarCategorias();        // <--- NUEVO
    cargarHabilidadesUsuario();

    document.getElementById("imagenes").addEventListener("change", previsualizarImagenes);
    document.getElementById("archivos_extra").addEventListener("change", listarArchivos);
    document.getElementById("formOferta").addEventListener("submit", enviarFormulario);
});

// =========================
// CARGAR CATEGORÍAS
// =========================
async function cargarCategorias() {
    try {
        const res = await fetch(`${API_URL}/api/categorias`);
        const data = await res.json();

        const select = document.getElementById("categoria");

        if (!data.ok) {
            select.innerHTML = `<option>Error cargando categorías</option>`;
            return;
        }

        data.categorias.forEach(cat => {
            select.innerHTML += `
                <option value="${cat.id_categoria}">
                    ${cat.nombre_categoria}
                </option>
            `;
        });
    } catch (error) {
        console.error("Error cargando categorías:", error);
    }
}

// =========================
// CARGAR HABILIDADES DEL USUARIO
// =========================
async function cargarHabilidadesUsuario() {
    try {
        const res = await fetch(`${API_URL}/api/usuario-habilidades/mias`, {
            credentials: "include"
        });
        const data = await res.json();

        const select = document.getElementById("id_habilidad");

        window.habilidades = data.data || [];

        window.habilidades.forEach(h => {
            select.innerHTML += `
                <option value="${h.id_habilidad}">
                    ${h.nombre_habilidad}
                </option>
            `;
        });

    } catch (error) {
        console.error("Error cargando habilidades del usuario:", error);
    }
}

// =========================
// MOSTRAR INFO DE LA HABILIDAD
// =========================
const infoHabilidad = document.getElementById("infoHabilidad");

document.getElementById("id_habilidad").addEventListener("change", function () {
    const idSeleccionada = this.value;

    if (idSeleccionada === "") {
        infoHabilidad.style.display = "none";
        infoHabilidad.innerHTML = "";
        return;
    }

    const habilidad = window.habilidades.find(h => h.id_habilidad == idSeleccionada);

    infoHabilidad.style.display = "block";
    infoHabilidad.innerHTML = `
        <h3>⭐ Habilidad seleccionada</h3>
        <p><strong>${habilidad.nombre_habilidad}</strong></p>
        <p><strong>Nivel:</strong> ${habilidad.nivel}/5</p>
        <p><strong>Descripción personal:</strong> ${habilidad.descripcion_personal || "Sin descripción"}</p>
    `;
});

// =========================
// PREVISUALIZAR IMÁGENES
// =========================
function previsualizarImagenes() {
    const preview = document.getElementById("previewImagenes");
    preview.innerHTML = "";

    [...this.files].forEach(file => {
        const url = URL.createObjectURL(file);
        preview.innerHTML += `<img src="${url}">`;
    });
}

// =========================
// LISTA DE ARCHIVOS EXTRA
// =========================
function listarArchivos() {
    const lista = document.getElementById("listaArchivos");
    lista.innerHTML = "";

    [...this.files].forEach(file => {
        lista.innerHTML += `<li>${file.name}</li>`;
    });
}

// =========================
// ENVIAR FORMULARIO
// =========================
async function enviarFormulario(e) {
    e.preventDefault();

    const form = document.getElementById("formOferta");
    const formData = new FormData(form);
    const mensaje = document.getElementById("mensaje");

    // Log para debugging
    console.log("📤 Enviando oferta al servidor...");
    for (let [key, value] of formData.entries()) {
        console.log(`  ${key}:`, value);
    }

    try {
        mensaje.textContent = "⏳ Publicando oferta...";
        mensaje.style.color = "#6b4bff";

        const res = await fetch(`${API_URL}/api/ofertas_publicas`, {
            method: "POST",
            body: formData,
            credentials: "include"
        });

        const data = await res.json();
        console.log("📥 Respuesta del servidor:", data);

        if (!data.ok) {
            mensaje.style.color = "red";
            mensaje.textContent = "❌ " + data.error;
            console.error("Error del servidor:", data.error);
            return;
        }

        mensaje.style.color = "green";
        mensaje.textContent = "✅ Oferta publicada correctamente. Redirigiendo...";
        
        console.log("✅ Oferta creada con ID:", data.id_oferta);

        setTimeout(() => {
            window.location.href = "ofertas_publicas.html";
        }, 1500);

    } catch (err) {
        console.error("❌ Error de conexión:", err);
        mensaje.style.color = "red";
        mensaje.textContent = "❌ Error al conectar con el servidor. Verifica que el servidor esté corriendo.";
    }
}
