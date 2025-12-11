const { Router } = require("express");
const router = Router();

// 🔥 ESTE MIDDLEWARE YA LO TIENES
const validarSesion = require("../middleware/validarsesion");

// ============================================
// GET /api/auth/me  → obtener usuario logueado
// ============================================
router.get("/me", validarSesion, (req, res) => {
    if (!req.session || !req.session.user) {
        return res.status(401).json({ ok: false, error: "No hay sesión activa" });
    }

    res.json({
        ok: true,
        data: {
            id_usuario: req.session.user.id,
            nombre: req.session.user.nombre,
            correo: req.session.user.correo
        }
    });
});

module.exports = router;
