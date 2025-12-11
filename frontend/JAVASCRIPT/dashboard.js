const API_URL = "https://localhost:5000";


document.addEventListener("DOMContentLoaded", () => {
    verificarSesion();
    configurarLogout();
});

// Verifica que haya sesión y obtiene datos básicos del usuario
async function verificarSesion() {
    try {
        const res = await fetch(`${API_URL}/api/autenticacion/sesion`, {
            method: "GET",
            credentials: "include"
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
            // No hay sesión, mandar al login
            window.location.href = "login.html";
            return;
        }

        const user = data.user; // { id, nombre, correo, ... }

        const saludo = document.getElementById("saludoUsuario");
        if (saludo && user?.nombre) {
            saludo.textContent = `Hola, ${user.nombre} 👋`;
        }

        // Aquí podrías llamar a funciones futuras:
        cargarResumenHabilidades(user.id);

        // cargarResumenOfertas(user.id);
        // cargarNotificaciones(user.id);

    } catch (error) {
        console.error("Error verificando sesión:", error);
        window.location.href = "login.html";
    }
}

function configurarLogout() {
    const btn = document.getElementById("btnLogout");
    if (!btn) return;

    btn.addEventListener("click", async () => {
        try {
            const res = await fetch(`${API_URL}/api/autenticacion/logout`, {
                method: "POST",
                credentials: "include"
            });

            // Ignoramos el body, con que devuelva ok nos basta
            window.location.href = "login.html";
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
            window.location.href = "login.html";
        }
    });
}

// 🔽 Estas funciones quedan listas para cuando conectes el backend real de esos módulos

async function cargarResumenHabilidades() {
  const spanContador = document.getElementById("contadorHabilidades");
  if (!spanContador) return;

  try {
    const res = await fetch(`${API_URL}/api/usuario-habilidades/mias`, {
      credentials: "include"
    });

    const data = await res.json();

    if (!res.ok || !data.ok) {
      spanContador.textContent = "0";
      return;
    }

    const total = data.data.length;
    spanContador.textContent = total;

    // (Opcional) si quieres manejar singular/plural en el texto:
    // const p = spanContador.parentElement;
    // if (p) {
    //   p.innerHTML = `Tienes <span id="contadorHabilidades">${total}</span> ` +
    //                 (total === 1 ? "habilidad registrada." : "habilidades registradas.");
    // }

  } catch (error) {
    console.error("Error obteniendo habilidades:", error);
    spanContador.textContent = "0";
  }
}


async function cargarResumenOfertas(idUsuario) {
    // TODO: implementar cuando se tengan claros los endpoints de ofertas
}

async function cargarNotificaciones(idUsuario) {
    // TODO: implementar con /api/notificaciones
}
