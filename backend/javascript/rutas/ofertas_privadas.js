// rutas/ofertas_privadas.js
const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");
const { body } = require("express-validator");
const validarCampos = require("../middleware/validarcampos");

const router = Router();

// 🔔 Crear notificación interna
async function crearNotificacion(id_usuario, mensaje) {
    try {
        await conexion.execute(
            `INSERT INTO notificaciones (id_usuario, mensaje)
             VALUES (?, ?)`,
            [id_usuario, mensaje]
        );
    } catch (error) {
        console.error("Error creando notificación:", error);
    }
}

// ============================================================
// 📌 Crear oferta privada
// POST /api/ofertas_privadas
// ============================================================
router.post(
    "/",
    validarSesion,
    [
        body("id_usuario_solicitante").isInt().withMessage("Debe ser un ID válido"),
        body("id_habilidad").isInt().withMessage("Debe ser un ID de habilidad")
    ],
    validarCampos,
    async (req, res) => {
        const id_usuario_ofertante = req.session.user.id;
        const { id_usuario_solicitante, id_habilidad } = req.body;

        try {
            if (id_usuario_solicitante === id_usuario_ofertante)
                return res.status(400).json({ ok: false, error: "No puedes enviarte una oferta a ti mismo" });

            const [hab] = await conexion.execute(
                "SELECT * FROM Habilidades WHERE id_habilidad = ?",
                [id_habilidad]
            );
            if (hab.length === 0)
                return res.status(404).json({ ok: false, error: "La habilidad no existe" });

            await conexion.execute(
                `INSERT INTO Ofertas
                (id_usuario_ofertante, id_usuario_solicitante, id_habilidad, estado, fecha_inicio)
                VALUES (?, ?, ?, 'pendiente', NOW())`,
                [id_usuario_ofertante, id_usuario_solicitante, id_habilidad]
            );

            await crearNotificacion(
                id_usuario_solicitante,
                `Has recibido una nueva oferta de ${req.session.user.nombre}`
            );

            res.json({ ok: true, message: "Oferta enviada correctamente" });

        } catch (error) {
            console.error("Error creando oferta privada:", error);
            res.status(500).json({ ok: false, error: error.message });
        }
    }
);

// ============================================================
// 📌 Ofertas recibidas
// ============================================================
router.get("/recibidas", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        const [rows] = await conexion.execute(
            `SELECT o.*, u.nombre AS nombre_ofertante, h.nombre_habilidad
             FROM Ofertas o
             JOIN Usuarios u ON o.id_usuario_ofertante = u.id_usuario
             JOIN Habilidades h ON o.id_habilidad = h.id_habilidad
             WHERE o.id_usuario_solicitante = ?
             ORDER BY o.fecha_inicio DESC`,
            [id_usuario]
        );

        res.json({ ok: true, data: rows });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

// ============================================================
// 📌 Ofertas enviadas
// ============================================================
router.get("/enviadas", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        const [rows] = await conexion.execute(
            `SELECT o.*, u.nombre AS nombre_solicitante, h.nombre_habilidad
             FROM Ofertas o
             JOIN Usuarios u ON o.id_usuario_solicitante = u.id_usuario
             JOIN Habilidades h ON o.id_habilidad = h.id_habilidad
             WHERE o.id_usuario_ofertante = ?
             ORDER BY o.fecha_inicio DESC`,
            [id_usuario]
        );

        res.json({ ok: true, data: rows });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

// ============================================================
// 📌 Aceptar oferta
// ============================================================
router.put("/aceptar/:id", validarSesion, async (req, res) => {
    const { id } = req.params;
    const id_usuario = req.session.user.id;

    try {
        const [oferta] = await conexion.execute(`SELECT * FROM Ofertas WHERE id_oferta = ?`, [id]);
        if (!oferta.length)
            return res.status(404).json({ ok: false, error: "Oferta no encontrada" });

        if (oferta[0].id_usuario_solicitante !== id_usuario)
            return res.status(403).json({ ok: false, error: "No estás autorizado" });

        await conexion.execute(
            "UPDATE Ofertas SET estado = 'aceptado' WHERE id_oferta = ?",
            [id]
        );

        await crearNotificacion(
            oferta[0].id_usuario_ofertante,
            `Tu oferta fue aceptada por ${req.session.user.nombre}`
        );

        res.json({ ok: true, message: "Oferta aceptada" });

    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

// ============================================================
// 📌 Cancelar oferta (solo ofertante)
// ============================================================
router.put("/cancelar/:id", validarSesion, async (req, res) => {
    const { id } = req.params;
    const id_usuario = req.session.user.id;

    try {
        const [oferta] = await conexion.execute(`SELECT * FROM Ofertas WHERE id_oferta = ?`, [id]);
        if (!oferta.length)
            return res.status(404).json({ ok: false, error: "No encontrada" });

        if (oferta[0].id_usuario_ofertante !== id_usuario)
            return res.status(403).json({ ok: false, error: "No puedes cancelar esta oferta" });

        await conexion.execute(
            "UPDATE Ofertas SET estado = 'rechazado' WHERE id_oferta = ?",
            [id]
        );

        await crearNotificacion(
            oferta[0].id_usuario_solicitante,
            `La oferta fue cancelada por ${req.session.user.nombre}`
        );

        res.json({ ok: true, message: "Oferta cancelada" });

    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

// ============================================================
// 📌 Finalizar oferta (ambos pueden)
// ============================================================
router.put("/finalizar/:id", validarSesion, async (req, res) => {
    const { id } = req.params;
    const id_usuario = req.session.user.id;

    try {
        const [oferta] = await conexion.execute(`SELECT * FROM Ofertas WHERE id_oferta = ?`, [id]);
        if (!oferta.length)
            return res.status(404).json({ ok: false, error: "No encontrada" });

        if (
            oferta[0].id_usuario_ofertante !== id_usuario &&
            oferta[0].id_usuario_solicitante !== id_usuario
        )
            return res.status(403).json({ ok: false, error: "No autorizado" });

        await conexion.execute(
            "UPDATE Ofertas SET estado = 'finalizado', fecha_fin = NOW() WHERE id_oferta = ?",
            [id]
        );

        const otroUsuario =
            oferta[0].id_usuario_ofertante === id_usuario
                ? oferta[0].id_usuario_solicitante
                : oferta[0].id_usuario_ofertante;

        await crearNotificacion(
            otroUsuario,
            `La oferta fue finalizada por ${req.session.user.nombre}`
        );

        res.json({ ok: true, message: "Oferta finalizada" });

    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;
