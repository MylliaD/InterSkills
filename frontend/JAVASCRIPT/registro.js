const API_URL = "https://localhost:5000";


document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("registroForm");
    const msg = document.getElementById("registroMessage");

    // Configurar fecha máxima (18 años atrás)
    const fechaInput = document.getElementById("fecha_nacimiento");
    const hoy = new Date();
    const fechaMinima = new Date(hoy.getFullYear() - 18, hoy.getMonth(), hoy.getDate());
    // Formato YYYY-MM-DD para el input date
    const yyyy = fechaMinima.getFullYear();
    const mm = String(fechaMinima.getMonth() + 1).padStart(2, '0');
    const dd = String(fechaMinima.getDate()).padStart(2, '0');
    fechaInput.max = `${yyyy}-${mm}-${dd}`;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        msg.textContent = "";

        const username = document.getElementById("username").value.trim();
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const fecha_nacimiento = document.getElementById("fecha_nacimiento");
        const contrasena = document.getElementById("contrasena").value;

        // Validación de edad 
        const fechaNacimientoVal = new Date(fecha_nacimiento.value);
        const hoy = new Date();
        let edad = hoy.getFullYear() - fechaNacimientoVal.getFullYear();
        const mes = hoy.getMonth() - fechaNacimientoVal.getMonth();
        
        if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimientoVal.getDate())) {
            edad--;
        }

        if (edad < 18) {
            msg.textContent = "Debes ser mayor de 18 años para registrarte.";
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/autenticacion/registro`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username,
                    nombre,
                    correo,
                    telefono,
                    fecha_nacimiento: fecha_nacimiento.value,
                    contrasena
                })
            });

            const data = await res.json();

            if (!res.ok || !data.ok) {
                msg.textContent = data.error || "No se pudo registrar.";
                return;
            }

            msg.style.color = "green";
            msg.textContent = "Registro exitoso. Redirigiendo al login...";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1000);

        } catch (error) {
            console.error(error);
            msg.textContent = "Error conectando con el servidor.";
        }
    });

});


