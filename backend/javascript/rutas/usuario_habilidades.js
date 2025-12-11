// usuario_habilidades.js
// Gestión de las habilidades que ofrece cada usuario (CON DESCRIPCIÓN PERSONAL)

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = Router();

/**
 * ======================================================
 * POST /api/usuario-habilidades
 * Registrar o actualizar una habilidad personal
 * ======================================================
 * Body: { id_habilidad, nivel, descripcion_personal }
 */
router.post("/", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;
    const { id_habilidad, nivel, descripcion_personal } = req.body;

    try {
        if (!id_habilidad || nivel == null) {
            return res.status(400).json({
                ok: false,
                error: "id_habilidad y nivel son obligatorios"
            });
        }

        // Nivel entre 1 y 7
        if (nivel < 1 || nivel > 5) {
            return res.status(400).json({
                ok: false,
                error: "El nivel debe estar entre 1 y 5"
            });
        }

        // Verificar que la habilidad exista
        const [existe] = await conexion.execute(
            "SELECT id_habilidad FROM Habilidades WHERE id_habilidad = ?",
            [id_habilidad]
        );

        if (existe.length === 0) {
            return res.status(404).json({
                ok: false,
                error: "La habilidad no existe en el sistema"
            });
        }

        // INSERT O UPDATE
        await conexion.execute(
            `INSERT INTO Usuario_Habilidad (id_usuario, id_habilidad, nivel, descripcion_personal)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
                nivel = VALUES(nivel),
                descripcion_personal = VALUES(descripcion_personal)`,
            [id_usuario, id_habilidad, nivel, descripcion_personal]
        );

        res.status(201).json({
            ok: true,
            message: "Habilidad registrada/actualizada correctamente"
        });

    } catch (error) {
        console.error("Error al registrar habilidad:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});


/**
 * ======================================================
 * GET /api/usuario-habilidades/mias
 * Listar habilidades del usuario autenticado
 * ======================================================
 */
router.get("/mias", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        const [rows] = await conexion.execute(
            `SELECT
                uh.id_habilidad,
                h.nombre_habilidad,
                uh.descripcion_personal,
                uh.nivel
             FROM Usuario_Habilidad uh
             INNER JOIN Habilidades h ON uh.id_habilidad = h.id_habilidad
             WHERE uh.id_usuario = ?`,
            [id_usuario]
        );

        res.json({ ok: true, data: rows });

    } catch (error) {
        console.error("Error al obtener habilidades:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});


/**
 * ======================================================
 * GET /api/usuario-habilidades/usuario/:id_usuario
 * Listar habilidades de otro usuario
 * ======================================================
 */
router.get("/usuario/:id_usuario", async (req, res) => {
    const { id_usuario } = req.params;

    try {
        const [rows] = await conexion.execute(
            `SELECT
                uh.id_habilidad,
                h.nombre_habilidad,
                uh.descripcion_personal,
                uh.nivel
             FROM Usuario_Habilidad uh
             INNER JOIN Habilidades h ON uh.id_habilidad = h.id_habilidad
             WHERE uh.id_usuario = ?`,
            [id_usuario]
        );

        res.json({ ok: true, data: rows });

    } catch (error) {
        console.error("Error al obtener habilidades del usuario:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});


/**
 * ======================================================
 * PUT /api/usuario-habilidades/:id_habilidad
 * Actualizar nivel + descripción personal
 * ======================================================
 */
router.put("/:id_habilidad", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;
    const { id_habilidad } = req.params;
    const { nivel, descripcion_personal } = req.body;

    try {
        if (nivel == null) {
            return res.status(400).json({
                ok: false,
                error: "El nivel es obligatorio"
            });
        }

        if (nivel < 1 || nivel > 5) {
            return res.status(400).json({
                ok: false,
                error: "El nivel debe estar entre 1 y 5"
            });
        }

        const [result] = await conexion.execute(
            `UPDATE Usuario_Habilidad
             SET nivel = ?, descripcion_personal = ?
             WHERE id_usuario = ? AND id_habilidad = ?`,
            [nivel, descripcion_personal, id_usuario, id_habilidad]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                ok: false,
                error: "La habilidad no está registrada para este usuario"
            });
        }

        res.json({
            ok: true,
            message: "Habilidad actualizada correctamente"
        });

    } catch (error) {
        console.error("Error al actualizar habilidad:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});


/**
 * ======================================================
 * DELETE /api/usuario-habilidades/:id_habilidad
 * Eliminar habilidad del usuario
 * ======================================================
 */
router.delete("/:id_habilidad", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;
    const { id_habilidad } = req.params;

    try {
        const [result] = await conexion.execute(
            `DELETE FROM Usuario_Habilidad
             WHERE id_usuario = ? AND id_habilidad = ?`,
            [id_usuario, id_habilidad]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                ok: false,
                error: "La habilidad no está registrada para este usuario"
            });
        }

        res.json({
            ok: true,
            message: "Habilidad eliminada correctamente"
        });

    } catch (error) {
        console.error("Error al eliminar habilidad:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;
