/* =====================================================
                PERFIL.JS — INTERSKILL
   Con categorías + habilidades dependientes
===================================================== */

const API_URL = "https://localhost:5000";

let usuarioActual = null; // El que está logueado
let idUsuarioPerfil = null; // El perfil que estamos viendo
let esMiPerfil = false;

// flags
let infoInicializado = false;
let redesInicializado = false;
let expInicializado = false;
let habInicializado = false;
let categoriasInicializadas = false;
let califInicializado = false;

document.addEventListener("DOMContentLoaded", () => {
    inicializarTabs();
    cargarSesionActual();
    configurarCambioFoto();
    configurarLogout();
    configurarModales();
});

/* =====================================================
                     SESIÓN
===================================================== */
async function cargarSesionActual() {
    try {
        const res = await fetch(`${API_URL}/api/autenticacion/sesion`, {
            credentials: "include",
        });

        const data = await res.json();

        if (!res.ok || !data.ok || !data.user) {
            window.location.href = "login.html";
            return;
        }

        usuarioActual = data.user;
        
        // Determinar qué perfil ver (si hay ?id=X en la URL)
        const urlParams = new URLSearchParams(window.location.search);
        const idParam = urlParams.get('id');

        if (idParam && idParam != usuarioActual.id) {
            idUsuarioPerfil = idParam;
            esMiPerfil = false;
        } else {
            idUsuarioPerfil = usuarioActual.id;
            esMiPerfil = true;
        }

        await cargarPerfilCabecera();
        
        // Detectar parámetro de tab en la URL y activar la pestaña correspondiente
        const tabParam = urlParams.get('tab');
        if (tabParam) {
            // Activar la pestaña especificada en el parámetro
            setTimeout(() => {
                const tabElement = document.querySelector(`.tab[data-tab="${tabParam}"]`);
                if (tabElement) {
                    tabElement.click();
                }
            }, 100); // Pequeño delay para asegurar que el DOM esté listo
        }
        
        if (esMiPerfil) {
            rellenarFormInfo();
        } else {
            // Ocultar formularios de edición y mostrar solo lectura si es necesario
            // O simplemente deshabilitar inputs.
            // Por simplicidad, ocultaremos las pestañas de edición o las haremos solo lectura.
            document.querySelectorAll('input, textarea, select').forEach(el => {
                if(!el.closest('.modal-content')) el.disabled = true;
            });
            document.querySelectorAll('button[type="submit"], #btnCambiarFoto, .btn-danger').forEach(btn => btn.style.display = 'none');
            
            // Mostrar botones de acción
            document.getElementById("accionesPerfil").style.display = "flex";
        }

    } catch (error) {
        console.error("Error obteniendo sesión:", error);
        window.location.href = "login.html";
    }
}

/* =====================================================
                CABECERA DEL PERFIL
===================================================== */
async function cargarPerfilCabecera() {
    try {
        const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
            credentials: "include",
        });

        const data = await res.json();
        if (!res.ok || !data.ok) return;

        const { usuario } = data.data;

        // Si es mi perfil, guardamos detalle en usuarioActual
        if (esMiPerfil) {
            usuarioActual.detalle = usuario;
        }

        document.getElementById("nombreUsuario").textContent =
            usuario.nombre || usuario.username;

        document.getElementById("correoUsuario").textContent = usuario.correo;
        document.getElementById("ubicacionUsuario").textContent = usuario.ubicacion || "";

        document.getElementById("telefonoUsuario").textContent =
            usuario.telefono || "Sin teléfono";

        const rep = Number(usuario.reputacion);
        document.getElementById("reputacionUsuario").textContent =
            isNaN(rep) ? "0.0" : rep.toFixed(1);

        const fotoPerfil = document.getElementById("fotoPerfil");
        fotoPerfil.src = usuario.foto_perfil
            ? `${API_URL}${usuario.foto_perfil}`
            : "../IMG/user.png";

    } catch (error) {
        console.error("Error al cargar cabecera:", error);
    }
}

/* =====================================================
                     LOGOUT
===================================================== */
function configurarLogout() {
    const btn = document.getElementById("logoutBtn");
    if (!btn) return;

    btn.addEventListener("click", async () => {
        try {
            await fetch(`${API_URL}/api/autenticacion/logout`, {
                method: "POST",
                credentials: "include",
            });
        } finally {
            window.location.href = "login.html";
        }
    });
}

/* =====================================================
                        TABS
===================================================== */
function inicializarTabs() {
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    function activarTab(nombre) {
        tabs.forEach(t => t.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        document.querySelector(`.tab[data-tab="${nombre}"]`)?.classList.add("active");
        document.getElementById(nombre)?.classList.add("active");

        switch (nombre) {
            case "info": if(esMiPerfil) rellenarFormInfo(); break;
            case "redes": cargarTabRedes(); break;
            case "experiencia": cargarTabExperiencia(); break;
            case "habilidades": cargarTabHabilidades(); break;
            case "calificaciones": cargarTabCalificaciones(); break;
        }
    }

    tabs.forEach(tab =>
        tab.addEventListener("click", () => activarTab(tab.dataset.tab))
    );
}

/* =====================================================
               FOTO DE PERFIL
===================================================== */
function configurarCambioFoto() {
    const btn = document.getElementById("btnCambiarFoto");
    const input = document.getElementById("inputFoto");
    const img = document.getElementById("fotoPerfil");

    if (!btn || !input || !img) return;

    btn.addEventListener("click", () => input.click());

    input.addEventListener("change", async e => {
        const file = e.target.files[0];
        if (!file) return;

        img.src = URL.createObjectURL(file);

        const formData = new FormData();
        formData.append("foto", file);

        await fetch(`${API_URL}/api/usuario/foto/${idUsuarioPerfil}`, {
            method: "PUT",
            credentials: "include",
            body: formData
        });
    });
}

/* =====================================================
              INFORMACIÓN PERSONAL
===================================================== */
function rellenarFormInfo() {
    if (!usuarioActual?.detalle) return;

    const u = usuarioActual.detalle;

    document.getElementById("nombre").value = u.nombre || "";
    document.getElementById("correo").value = u.correo || "";
    document.getElementById("telefono").value = u.telefono || "";
    document.getElementById("fecha_nacimiento").value =
        u.fecha_nacimiento ? u.fecha_nacimiento.split("T")[0] : "";

    document.getElementById("ubicacion").value = u.ubicacion || "";
    document.getElementById("nomenclatura").value = u.nomenclatura || "";
    document.getElementById("barrio").value = u.barrio || "";
    document.getElementById("localidad").value = u.localidad || "";
    document.getElementById("biografia").value = u.biografia || "";

    const form = document.getElementById("formInfo");
    const msg = document.getElementById("infoMessage");

    if (!infoInicializado) {
        infoInicializado = true;

        document.getElementById("btnCancelarInfo").addEventListener("click", () => {
            rellenarFormInfo();
            msg.textContent = "";
        });

        form.addEventListener("submit", async e => {
            e.preventDefault();
            msg.textContent = "";

            const payload = {
                nombre: document.getElementById("nombre").value.trim(),
                telefono: document.getElementById("telefono").value.trim(),
                fecha_nacimiento: document.getElementById("fecha_nacimiento").value || null,
                biografia: document.getElementById("biografia").value.trim(),
                ubicacion: document.getElementById("ubicacion").value.trim(),
                nomenclatura: document.getElementById("nomenclatura").value.trim(),
                barrio: document.getElementById("barrio").value.trim(),
                localidad: document.getElementById("localidad").value.trim(),
            };

            const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
                method: "PUT",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (!res.ok || !data.ok) {
                msg.style.color = "red";
                msg.textContent = data.error;
                return;
            }

            Object.assign(usuarioActual.detalle, payload);
            await cargarPerfilCabecera();

            msg.style.color = "green";
            msg.textContent = "Perfil actualizado.";
        });
    }
}

/* =====================================================
                   REDES SOCIALES
===================================================== */
async function cargarTabRedes() {
    const form = document.getElementById("formRed");
    const msg = document.getElementById("redesMessage");
    const lista = document.getElementById("listaRedes");

    if (esMiPerfil && !redesInicializado) {
        // Cargar redes existentes en los campos
        await cargarRedesEnFormulario();
        
        form.addEventListener("submit", async e => {
            e.preventDefault();

            msg.textContent = "Guardando...";
            msg.style.color = "blue";

            try {
                // Recopilar todas las redes sociales
                const redesNuevas = [];
                const plataformas = [
                    {id: 'tiktok', nombre: 'TikTok'},
                    {id: 'instagram', nombre: 'Instagram'},
                    {id: 'facebook', nombre: 'Facebook'},
                    {id: 'linkedin', nombre: 'LinkedIn'},
                    {id: 'twitter', nombre: 'Twitter'},
                    {id: 'youtube', nombre: 'YouTube'}
                ];
                
                plataformas.forEach(platform => {
                    const enlace = document.getElementById(platform.id).value.trim();
                    if (enlace) {
                        redesNuevas.push({
                            plataforma: platform.nombre,
                            enlace: enlace
                        });
                    }
                });

                // Obtener redes existentes
                const resExistentes = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
                    credentials: "include"
                });
                const dataExistentes = await resExistentes.json();
                
                // Eliminar todas las redes existentes una por una
                if (dataExistentes.ok && dataExistentes.data.redes) {
                    for (const red of dataExistentes.data.redes) {
                        await fetch(`${API_URL}/api/redes/${red.id_red}`, {
                            method: "DELETE",
                            credentials: "include"
                        });
                    }
                }

                // Agregar las nuevas redes
                for (const red of redesNuevas) {
                    await fetch(`${API_URL}/api/redes`, {
                        method: "POST",
                        credentials: "include",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(red)
                    });
                }

                msg.style.color = "green";
                msg.textContent = "✅ Redes sociales actualizadas correctamente";
                await listarRedes();
            } catch (error) {
                console.error("Error guardando redes:", error);
                msg.style.color = "red";
                msg.textContent = "❌ Error al guardar redes sociales";
            }
        });
        
        redesInicializado = true;
    }

    await cargarRedesEnFormulario();
    listarRedes();

    async function cargarRedesEnFormulario() {
        if (!esMiPerfil) return;
        
        try {
            const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
                credentials: "include",
            });
            const data = await res.json();
            
            if (data.ok && data.data.redes) {
                data.data.redes.forEach(r => {
                    const platformId = r.plataforma.toLowerCase().replace(' / x', '').replace('/x', '');
                    const input = document.getElementById(platformId);
                    if (input) {
                        input.value = r.enlace;
                    }
                });
            }
        } catch (e) {
            console.error("Error cargando redes en formulario:", e);
        }
    }

    async function listarRedes() {
        lista.innerHTML = "<p>Cargando...</p>";
        
        try {
             const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
                credentials: "include",
            });
            const data = await res.json();
            
            if (!data.ok) {
                lista.innerHTML = "<p>Error cargando redes.</p>";
                return;
            }
            
            const redes = data.data.redes;

            if (redes.length === 0) {
                lista.innerHTML = "<p>No hay redes sociales.</p>";
                return;
            }

            lista.innerHTML = "";
            
            // Iconos para cada plataforma
            const iconos = {
                'TikTok': '🎵',
                'Instagram': '📷',
                'Facebook': '👥',
                'LinkedIn': '💼',
                'Twitter': '🐦',
                'Twitter / X': '🐦',
                'YouTube': '▶️',
                'Youtube': '▶️'
            };
            
            redes.forEach(r => {
                const card = document.createElement("div");
                card.className = "card";
                const icono = iconos[r.plataforma] || '🔗';

                card.innerHTML = `
                    <h3>${icono} ${r.plataforma}</h3>
                    <p><a href="${r.enlace}" target="_blank">${r.enlace}</a></p>
                    ${esMiPerfil ? `<button class="btn btn-danger" data-id="${r.id_red}">Eliminar</button>` : ''}
                `;

                lista.appendChild(card);
            });

            if(esMiPerfil){
                lista.querySelectorAll(".btn-danger").forEach(btn => {
                    btn.addEventListener("click", async () => {
                        const id = btn.dataset.id;
                        await fetch(`${API_URL}/api/redes/${id}`, { method: "DELETE", credentials: "include" });
                        listarRedes();
                        cargarRedesEnFormulario();
                    });
                });
            }
        } catch (e) {
            console.error(e);
            lista.innerHTML = "<p>Error.</p>";
        }
    }
}

/* =====================================================
                    EXPERIENCIA
===================================================== */
async function cargarTabExperiencia() {
    const form = document.getElementById("formExperiencia");
    if (form && !form._listenerAgregado && esMiPerfil) {
        form.addEventListener("submit", guardarExperiencia);
        form._listenerAgregado = true;
    }
    listarExperiencia();
}

async function listarExperiencia() {
    const lista = document.getElementById("listaExperiencia");
    lista.innerHTML = "Cargando...";

    try {
        // Usamos el endpoint de perfil completo para obtener experiencia de cualquier usuario
        const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
            credentials: "include",
        });

        const data = await res.json();

        if (!data.ok) {
            lista.innerHTML = "<p>Error cargando experiencia.</p>";
            return;
        }
        
        const experiencia = data.data.experiencia;

        if (!experiencia || experiencia.length === 0) {
            lista.innerHTML = "<p>No hay experiencia registrada.</p>";
            return;
        }

        lista.innerHTML = "";

        experiencia.forEach(exp => {
            const card = document.createElement("div");
            card.className = "card";

            // Nota: el endpoint de perfil devuelve campos ligeramente distintos a /mias?
            // Revisando usuario.js: id_experiencia, empresa, tiempo_servicio, descripcion
            // Revisando experiencia.js: id_experiencia, empresa, cargo, descripcion, fecha_inicio, fecha_fin
            // Hay inconsistencia en el backend. usuario.js devuelve 'tiempo_servicio' en lugar de fechas.
            // Adaptaremos la visualización.
            
            card.innerHTML = `
                <h3>${exp.empresa}</h3>
                <p>${exp.tiempo_servicio || "Tiempo no especificado"}</p>
                <p>${exp.descripcion || ""}</p>
                ${esMiPerfil ? `<button class="btn btn-danger" data-id="${exp.id_experiencia}">Eliminar</button>` : ''}
            `;

            lista.appendChild(card);
        });

        if(esMiPerfil){
            lista.querySelectorAll(".btn-danger").forEach(btn => {
                btn.addEventListener("click", async () => {
                    const id = btn.dataset.id;
                    await fetch(`${API_URL}/api/experiencia/${id}`, { method: "DELETE", credentials: "include" });
                    listarExperiencia();
                });
            });
        }

    } catch (err) {
        console.error("Error cargando experiencia:", err);
        lista.innerHTML = "<p>Error cargando experiencia.</p>";
    }
}

async function guardarExperiencia(e) {
    e.preventDefault();
    const msg = document.getElementById("msgExperiencia");
    const payload = {
        empresa: document.getElementById("empresa").value.trim(),
        cargo: document.getElementById("cargo").value.trim(),
        descripcion: document.getElementById("descripcion").value.trim(),
        fecha_inicio: document.getElementById("fecha_inicio").value,
        fecha_fin: document.getElementById("fecha_fin").value || null,
    };

    try {
        const res = await fetch(`${API_URL}/api/experiencia`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!data.ok) {
            msg.style.color = "red";
            msg.textContent = "❌ " + (data.error || "Error");
            return;
        }
        msg.style.color = "green";
        msg.textContent = "✔ Guardado";
        e.target.reset();
        listarExperiencia();
    } catch (err) {
        msg.style.color = "red";
        msg.textContent = "❌ Error";
    }
}

/* =====================================================
                   HABILIDADES
===================================================== */
async function cargarTabHabilidades() {
    // ... lógica de carga de selects (solo si es mi perfil o si queremos mostrar algo)
    // Para ver habilidades de otro, usamos el endpoint de perfil.
    
    const lista = document.getElementById("listaHabilidades");
    lista.innerHTML = "Cargando...";
    
    try {
        const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {
            credentials: "include",
        });
        const data = await res.json();
        
        if (!data.ok) { lista.innerHTML = "Error"; return; }
        
        const habilidades = data.data.habilidades;
        
        if (habilidades.length === 0) {
            lista.innerHTML = "<p>No hay habilidades.</p>";
            return;
        }
        
        lista.innerHTML = "";
        const niveles = { 1: "Bajo", 2: "Medio", 3: "Alto", 4: "Profesional", 5: "Experto" };

        habilidades.forEach(h => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h3>${h.nombre_habilidad}</h3>
                <p>${h.desc_habilidad || ""}</p>
                <p><strong>Nivel:</strong> ${niveles[h.nivel] || h.nivel}</p>
                ${esMiPerfil ? `<button class="btn btn-danger" data-id="${h.id_habilidad}">Eliminar</button>` : ''}
            `;
            lista.appendChild(card);
        });
        
        if(esMiPerfil) {
            // Lógica de eliminar
             lista.querySelectorAll(".btn-danger").forEach(btn => {
                btn.addEventListener("click", async () => {
                    const id = btn.dataset.id;
                    await fetch(`${API_URL}/api/usuario-habilidades/${id}`, { method: "DELETE", credentials: "include" });
                    cargarTabHabilidades();
                });
            });
            
            // Lógica de agregar (solo si es mi perfil)
            if(!habInicializado) {
                const selectCategoria = document.getElementById("selectCategoria");
                const selectHabilidad = document.getElementById("selectHabilidad");
                const nivelSelect = document.getElementById("nivel");
                const descInput = document.getElementById("descripcion_personal");
                const msg = document.getElementById("habMessage");
                const form = document.getElementById("formHab");
                
                if (selectCategoria && selectHabilidad && form) {
                    // Cargar categorías
                    console.log("Cargando categorías...");
                    const resCat = await fetch(`${API_URL}/api/categorias`);
                    const dataCat = await resCat.json();
                    console.log("Categorías recibidas:", dataCat);
                    
                    if(dataCat.ok) {
                        selectCategoria.innerHTML = `<option value="">Selecciona una categoría...</option>`;
                        dataCat.categorias.forEach(c => {
                            const opt = document.createElement("option");
                            opt.value = c.id_categoria;
                            opt.textContent = c.nombre_categoria;
                            selectCategoria.appendChild(opt);
                        });
                        console.log("Categorías cargadas:", dataCat.categorias.length);
                    }
                    
                    selectCategoria.addEventListener("change", async () => {
                        const idCat = selectCategoria.value;
                        selectHabilidad.innerHTML = `<option value="">Selecciona una habilidad...</option>`;
                        if (!idCat) return;
                        
                        const resHab = await fetch(`${API_URL}/api/categoria_habilidad/${idCat}`);
                        const dataHab = await resHab.json();
                        if (dataHab.ok) {
                            dataHab.data.forEach(h => {
                                const opt = document.createElement("option");
                                opt.value = h.id_habilidad;
                                opt.textContent = h.nombre_habilidad;
                                selectHabilidad.appendChild(opt);
                            });
                        }
                    });
                    
                    form.addEventListener("submit", async e => {
                        e.preventDefault();
                        const id_habilidad = selectHabilidad.value;
                        const nivel = parseInt(nivelSelect.value);
                        const descripcion_personal = descInput.value.trim();
                        
                        if (!id_habilidad) {
                            msg.textContent = "Selecciona una habilidad";
                            msg.style.color = "red";
                            return;
                        }
                        
                        const resPost = await fetch(`${API_URL}/api/usuario-habilidades`, {
                            method: "POST",
                            credentials: "include",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id_habilidad, nivel, descripcion_personal })
                        });
                        const dataPost = await resPost.json();
                        if(dataPost.ok) {
                            msg.textContent = "✅ Habilidad agregada";
                            msg.style.color = "green";
                            form.reset();
                            habInicializado = false; // Reset para que recargue
                            cargarTabHabilidades();
                        } else {
                            msg.textContent = dataPost.error;
                            msg.style.color = "red";
                        }
                    });
                    
                    habInicializado = true;
                } else {
                    console.error("No se encontraron los elementos del formulario de habilidades");
                }
            }
        }
        
    } catch (e) {
        console.error(e);
    }
}

/* =====================================================
                CALIFICACIONES
===================================================== */
async function cargarTabCalificaciones() {
    const lista = document.getElementById("listaCalificaciones");
    lista.innerHTML = "Cargando...";

    // Si es mi perfil, uso /mias. Si es otro, uso /usuario/:id
    const endpoint = esMiPerfil ? `${API_URL}/api/calificaciones/mias` : `${API_URL}/api/calificaciones/usuario/${idUsuarioPerfil}`;

    const res = await fetch(endpoint, {
        credentials: "include",
    });

    const data = await res.json();

    if (!data.ok) {
        lista.innerHTML = "<p>Error cargando calificaciones.</p>";
        return;
    }

    if (data.data.length === 0) {
        lista.innerHTML = "<p>No hay calificaciones aún.</p>";
        return;
    }

    lista.innerHTML = "";

    data.data.forEach(c => {
        const card = document.createElement("div");
        card.className = "card";

        const estrellas = "⭐".repeat(c.estrellas || c.puntuacion || 0);
        const fecha = c.fecha ? c.fecha.split("T")[0] : "";

        card.innerHTML = `
            <h3>${estrellas} (${c.estrellas || c.puntuacion})</h3>
            <p><strong>De:</strong> ${c.nombre_calificador || c.nombre_emisor}</p>
            <p>${c.comentario || ""}</p>
            <p><small>${fecha}</small></p>
        `;

        lista.appendChild(card);
    });
}

/* =====================================================
                MODALES Y ACCIONES
===================================================== */
/* =====================================================
                MODALES Y ACCIONES
===================================================== */
function configurarModales() {
    // WHATSAPP
    const btnWA = document.getElementById("btnWhatsApp");
    if (btnWA) {
        btnWA.addEventListener("click", async () => {
            try {
                // 1. Guardar contacto en BD
                const res = await fetch(`${API_URL}/api/contacto/whatsapp`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ id_destinatario: idUsuarioPerfil })
                });
                
                const data = await res.json();
                
                if (data.ok) {
                    // 2. Abrir WhatsApp
                    const url = `https://wa.me/${data.telefono}?text=Hola ${data.nombre}, vi tu perfil en InterSkills y me interesa contactarte.`;
                    window.open(url, '_blank');
                } else {
                    alert("Error: " + data.error);
                }
            } catch (error) {
                console.error("Error contactando WhatsApp:", error);
                alert("Error al intentar contactar por WhatsApp");
            }
        });
    }

    // CONTACTAR (CORREO)
    const btnContactar = document.getElementById("btnContactar");
    if (btnContactar) {
        btnContactar.addEventListener("click", () => {
            const modal = document.getElementById("modalContactar");
            if (modal) modal.classList.remove("hidden");
        });
    }
    
    const btnEnviarContacto = document.getElementById("btnEnviarContacto");
    if (btnEnviarContacto) {
        btnEnviarContacto.addEventListener("click", async () => {
            const asunto = document.getElementById("asuntoContacto").value;
            const mensaje = document.getElementById("mensajeContacto").value;
            
            const res = await fetch(`${API_URL}/api/contacto/usuario`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ id_destinatario: idUsuarioPerfil, asunto, mensaje })
            });
            const data = await res.json();
            if(data.ok) {
                alert("Mensaje enviado");
                cerrarModal('modalContactar');
            } else {
                alert("Error: " + data.error);
            }
        });
    }

    // CALIFICAR
    const btnCalificar = document.getElementById("btnCalificar");
    if (btnCalificar) {
        btnCalificar.addEventListener("click", async () => {
            const modal = document.getElementById("modalCalificar");
            if (modal) modal.classList.remove("hidden");
        });
    }
    
    // CONFIGURAR SISTEMA DE ESTRELLAS (UNA SOLA VEZ)
    const stars = document.querySelectorAll('.star');
    const inputEstrellas = document.getElementById('estrellasCalificar');
    
    if (stars.length > 0 && inputEstrellas) {
        // Inicializar con 5 estrellas
        stars.forEach((star, index) => {
            if (index < 5) star.classList.add('active');
        });
        
        // Click en estrellas - configurar una sola vez
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const value = parseInt(this.getAttribute('data-value'));
                inputEstrellas.value = value;
                
                console.log('Click en estrella:', value); // Debug
                
                // Actualizar visual
                stars.forEach((s, idx) => {
                    if (idx < value) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
            });
        });
    }
    
    const btnEnviarCalificacion = document.getElementById("btnEnviarCalificacion");
    if (btnEnviarCalificacion) {
        btnEnviarCalificacion.addEventListener("click", async () => {
            const estrellas = document.getElementById("estrellasCalificar").value;
            const comentario = document.getElementById("comentarioCalificar").value;
            const id_oferta = document.getElementById("selectOfertaCalificar").value;
            
            if (!comentario.trim()) {
                alert("Por favor escribe un comentario");
                return;
            }
            
            const res = await fetch(`${API_URL}/api/calificaciones`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ 
                    id_oferta: id_oferta, 
                    id_usuario_calificado: idUsuarioPerfil, 
                    estrellas, 
                    comentario 
                })
            });
            const data = await res.json();
            if(data.ok) {
                alert("✅ Calificación enviada exitosamente");
                cerrarModal('modalCalificar');
                // Limpiar formulario
                document.getElementById("comentarioCalificar").value = "";
                // Recargar calificaciones si estamos en esa pestaña
                cargarTabCalificaciones();
            } else {
                alert("Error: " + data.error);
            }
        });
    }

    // OFERTA PRIVADA
    const btnOfertaPrivada = document.getElementById("btnOfertaPrivada");
    if (btnOfertaPrivada) {
        btnOfertaPrivada.addEventListener("click", async () => {
            const modal = document.getElementById("modalOfertaPrivada");
            if (modal) modal.classList.remove("hidden");
            // Cargar habilidades del usuario perfil
            const select = document.getElementById("selectHabilidadPrivada");
            if (select) {
                select.innerHTML = "Cargando...";
                
                const res = await fetch(`${API_URL}/api/usuario/${idUsuarioPerfil}`, {credentials: "include"});
                const data = await res.json();
                if(data.ok && data.data.habilidades.length > 0) {
                    select.innerHTML = "";
                    data.data.habilidades.forEach(h => {
                        const opt = document.createElement("option");
                        opt.value = h.id_habilidad;
                        opt.textContent = h.nombre_habilidad;
                        select.appendChild(opt);
                    });
                } else {
                    select.innerHTML = "<option value=''>No tiene habilidades</option>";
                }
            }
        });
    }
    
    const btnEnviarOfertaPrivada = document.getElementById("btnEnviarOfertaPrivada");
    if (btnEnviarOfertaPrivada) {
        btnEnviarOfertaPrivada.addEventListener("click", async () => {
            const id_habilidad = document.getElementById("selectHabilidadPrivada").value;
            const descripcion = document.getElementById("descripcionOfertaPrivada").value;
            
            if(!id_habilidad) {
                alert("Por favor selecciona una habilidad");
                return;
            }
            
            if(!descripcion.trim()) {
                alert("Por favor describe los detalles de la oferta");
                return;
            }
            
            const res = await fetch(`${API_URL}/api/ofertas_privadas`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ 
                    id_usuario_solicitante: idUsuarioPerfil, 
                    id_habilidad,
                    descripcion 
                })
            });
            const data = await res.json();
            if(data.ok) {
                alert("✅ Oferta privada enviada exitosamente");
                cerrarModal('modalOfertaPrivada');
                // Limpiar formulario
                document.getElementById("descripcionOfertaPrivada").value = "";
            } else {
                alert("Error: " + data.error);
            }
        });
    }
}

function cerrarModal(id) {
    document.getElementById(id).classList.add("hidden");
}
