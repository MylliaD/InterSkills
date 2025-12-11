const API_URL = "https://localhost:5000";

document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const resultsContainer = document.getElementById("resultsContainer");
    const loading = document.getElementById("loading");

    // Verificar si hay parámetro en URL (ej: buscar.html?q=java)
    const urlParams = new URLSearchParams(window.location.search);
    const queryParam = urlParams.get('q');
    if (queryParam) {
        searchInput.value = queryParam;
        realizarBusqueda(queryParam);
    }

    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query.length >= 2) {
            // Actualizar URL sin recargar
            const newUrl = `${window.location.pathname}?q=${encodeURIComponent(query)}`;
            window.history.pushState({ path: newUrl }, '', newUrl);
            realizarBusqueda(query);
        }
    });

    async function realizarBusqueda(query) {
        resultsContainer.innerHTML = "";
        loading.style.display = "block";

        try {
            const res = await fetch(`${API_URL}/api/buscar?q=${encodeURIComponent(query)}`, {
                credentials: "include"
            });
            const data = await res.json();

            loading.style.display = "none";

            if (!data.ok) {
                resultsContainer.innerHTML = `<p class="no-results">Error: ${data.error}</p>`;
                return;
            }

            const { usuarios, habilidades, categorias } = data.resultados;

            if (usuarios.length === 0 && habilidades.length === 0 && categorias.length === 0) {
                resultsContainer.innerHTML = `<p class="no-results">No se encontraron resultados para "${query}"</p>`;
                return;
            }

            // Renderizar Usuarios
            if (usuarios.length > 0) {
                let html = `<div class="results-section"><h3>👤 Usuarios (${usuarios.length})</h3>`;
                usuarios.forEach(u => {
                    html += `
                        <div class="result-card">
                            <div class="result-info">
                                <h4>${u.nombre}</h4>
                                <p>@${u.username}</p>
                            </div>
                            <a href="perfil.html?id=${u.id_usuario}" class="btn-secondary btn-sm">Ver Perfil</a>
                        </div>
                    `;
                });
                html += `</div>`;
                resultsContainer.innerHTML += html;
            }

            // Renderizar Habilidades
            if (habilidades.length > 0) {
                let html = `<div class="results-section"><h3>⚡ Habilidades (${habilidades.length})</h3>`;
                habilidades.forEach(h => {
                    html += `
                        <div class="result-card">
                            <div class="result-info">
                                <h4>${h.nombre_habilidad}</h4>
                                <p class="badge">${h.nombre_categoria}</p>
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
                resultsContainer.innerHTML += html;
            }

            // Renderizar Categorías
            if (categorias.length > 0) {
                let html = `<div class="results-section"><h3>📂 Categorías (${categorias.length})</h3>`;
                categorias.forEach(c => {
                    html += `
                        <div class="result-card">
                            <div class="result-info">
                                <h4>${c.nombre_categoria}</h4>
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
                resultsContainer.innerHTML += html;
            }

        } catch (error) {
            console.error(error);
            loading.style.display = "none";
            resultsContainer.innerHTML = `<p class="no-results">Ocurrió un error al buscar.</p>`;
        }
    }
});
