document.addEventListener("DOMContentLoaded", () => {
    const darkModeToggle = document.getElementById("darkModeToggle");
    const fontBtns = document.querySelectorAll(".font-btn");

    // 1. Cargar preferencias guardadas
    const savedTheme = localStorage.getItem("theme");
    const savedFontSize = localStorage.getItem("fontSize");

    // Aplicar tema
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (darkModeToggle) darkModeToggle.checked = true;
    }

    // Aplicar fuente
    if (savedFontSize) {
        document.documentElement.className = ""; // Limpiar clases previas
        document.documentElement.classList.add(`font-${savedFontSize}`);
        updateActiveFontBtn(savedFontSize);
    } else {
        updateActiveFontBtn("medium");
    }

    // 2. Evento Modo Oscuro
    if (darkModeToggle) {
        darkModeToggle.addEventListener("change", () => {
            if (darkModeToggle.checked) {
                document.body.classList.add("dark-mode");
                localStorage.setItem("theme", "dark");
            } else {
                document.body.classList.remove("dark-mode");
                localStorage.setItem("theme", "light");
            }
        });
    }

    // 3. Evento Tamaño de Fuente
    fontBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const size = btn.dataset.size;
            
            // Aplicar clase al HTML
            document.documentElement.className = ""; 
            document.documentElement.classList.add(`font-${size}`);
            
            // Guardar
            localStorage.setItem("fontSize", size);
            
            // Actualizar UI botones
            updateActiveFontBtn(size);
        });
    });

    function updateActiveFontBtn(size) {
        fontBtns.forEach(btn => {
            if (btn.dataset.size === size) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    }
});

// Script global para aplicar preferencias al cargar cualquier página
// (Esto debería ir en un archivo común o incluirse en todas las páginas)
(function applyGlobalSettings() {
    const savedTheme = localStorage.getItem("theme");
    const savedFontSize = localStorage.getItem("fontSize");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    if (savedFontSize) {
        document.documentElement.classList.add(`font-${savedFontSize}`);
    }
})();
