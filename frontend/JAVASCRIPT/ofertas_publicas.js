const API_URL = "https://localhost:5000";

document.addEventListener("DOMContentLoaded", () => {
    cargarCategorias();
    cargarOfertas();

    document.getElementById("btnFiltrar").addEventListener("click", cargarOfertas);
});


// ======================================================
// 🔵 CARGAR CATEGORÍAS
// ======================================================
async function cargarCategorias() {
    try {
        const res = await fetch(`${API_URL}/api/categorias`);
        const data = await res.json();

        console.log("Categorias recibidas:", data);

        if (!data.ok) {
            console.error("Error al obtener categorías:", data.error);
            return;
        }

        const select = document.getElementById("filtroCategorias");

        data.categorias.forEach(cat => {
            select.innerHTML += `
                <option value="${cat.id_categoria}">${cat.nombre_categoria}</option>
            `;
        });

    } catch (error) {
        console.error("Error conectando al servidor de categorías:", error);
    }
}



// ======================================================
// 🔵 CARGAR OFERTAS PÚBLICAS
// ======================================================
async function cargarOfertas() {
    const cont = document.getElementById("contenedorOfertas");
    cont.innerHTML = "Cargando...";

    const texto = document.getElementById("buscarTexto").value.trim();
    const categoria = document.getElementById("filtroCategorias").value;
    const ubicacion = document.getElementById("filtroUbicacion").value.trim();
    const precioMin = document.getElementById("precioMin").value;
    const precioMax = document.getElementById("precioMax").value;

    let query = [];

    if (texto) query.push(`buscar=${encodeURIComponent(texto)}`);
    if (categoria) query.push(`categoria=${categoria}`);
    if (ubicacion) query.push(`ubicacion=${encodeURIComponent(ubicacion)}`);
    if (precioMin) query.push(`precio_min=${precioMin}`);
    if (precioMax) query.push(`precio_max=${precioMax}`);

    const url = `${API_URL}/api/ofertas_publicas?${query.join("&")}`;
    console.log("📌 URL consultada:", url);

    try {
        const res = await fetch(url);
        const data = await res.json();

        console.log("📌 Respuesta ofertas:", data);

        if (!data.ok) {
            cont.innerHTML = "Error cargando ofertas.";
            return;
        }

        if (data.data.length === 0) {
            cont.innerHTML = "<p>No hay ofertas públicas disponibles.</p>";
            return;
        }

        cont.innerHTML = data.data.map(oferta => renderCard(oferta)).join("");

    } catch (err) {
        console.error("❌ Error cargando ofertas:", err);
        cont.innerHTML = "Error al conectar con el servidor.";
    }
}



// ======================================================
// 🔵 TARJETA DE OFERTA
// ======================================================
function renderCard(o) {
    return `
        <div class="card-pro">
            <h3>${o.titulo}</h3>
            <p class="descripcion">${o.descripcion.substring(0, 80)}...</p>
            <p class="precio">${o.precio ? "$" + o.precio : "Precio a acordar"}</p>

            <p class="ubicacion">📍 ${o.ubicacion}</p>

            <a href="detalle_oferta.html?id=${o.id_oferta_publica}" class="btn-ver">
                Ver más
            </a>
        </div>
    `;
}