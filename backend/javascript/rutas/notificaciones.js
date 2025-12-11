// javascript/rutas/notificaciones.js
// ===============================================
// 📌 Notificaciones internas según tu tabla REAL
// ===============================================

const express = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = express.Router();

// ===============================================
//  Paginación + Filtros (Tipo, Estado, Fecha)
//  GET /api/notificaciones/paginado?page=1&limit=15&estado=no-leidas&tipo=seguridad&fecha=hoy
// ===============================================
router.get("/paginado", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    // Parámetros recibidos
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 15;

    const estado = req.query.estado || null; // "leidas", "no-leidas"
    const tipo = req.query.tipo || null;     // "seguridad", "alerta", etc.
    const fecha = req.query.fecha || null;   // "hoy", "ayer", "semana", "antiguas"

    const offset = (page - 1) * limit;

    // -------------------------------------------
    //  Construcción dinámica del WHERE
    // -------------------------------------------
    let filtrosSQL = "WHERE id_usuario = ?";
    let params = [id_usuario];

    // Filtro: estado
    if (estado === "leidas") {
        filtrosSQL += " AND leido = 1";
    } else if (estado === "no-leidas") {
        filtrosSQL += " AND leido = 0";
    }

    // Filtro: tipo
    if (tipo) {
        filtrosSQL += " AND tipo = ?";
        params.push(tipo);
    }

    // Filtro: fecha
    if (fecha === "hoy") {
        filtrosSQL += " AND DATE(fecha) = CURDATE()";
    }
    else if (fecha === "ayer") {
        filtrosSQL += " AND DATE(fecha) = DATE_SUB(CURDATE(), INTERVAL 1 DAY)";
    }
    else if (fecha === "semana") {
        filtrosSQL += " AND fecha >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)";
    }
    else if (fecha === "antiguas") {
        filtrosSQL += " AND fecha < DATE_SUB(CURDATE(), INTERVAL 7 DAY)";
    }

    try {
        // -------------------------------------------
        // Total sin paginar (para saber si hay más)
        // -------------------------------------------
        const [countRows] = await conexion.execute(
            `SELECT COUNT(*) AS total
             FROM notificaciones
             ${filtrosSQL}`,
            params
        );

        const total = countRows[0].total;
        const totalPaginas = Math.ceil(total / limit);

        // -------------------------------------------
        // Obtener página actual
        // -------------------------------------------
        const [rows] = await conexion.execute(
            `SELECT id_notificacion, tipo, mensaje, enlace, fecha, leido
             FROM notificaciones
             ${filtrosSQL}
             ORDER BY fecha DESC
             LIMIT ? OFFSET ?`,
            [...params, limit, offset]
        );

        res.json({
            ok: true,
            pagina: page,
            totalPaginas,
            total,
            notificaciones: rows
        });

    } catch (error) {
        console.error("❌ Error en /paginado:", error);
        res.status(500).json({ ok: false, error: "Error interno del servidor" });
    }
});


// ===============================================
// 1️⃣ Crear notificación
// ===============================================
router.post("/crear", async (req, res) => {
    const { id_usuario, tipo, mensaje, enlace } = req.body;

    if (!id_usuario || !mensaje) {
        return res.status(400).json({ ok: false, error: "Datos incompletos" });
    }

    try {
        await conexion.execute(
            `INSERT INTO notificaciones (id_usuario, tipo, mensaje, enlace)
             VALUES (?, ?, ?, ?)`,
            [id_usuario, tipo || "Notificación", mensaje, enlace || null]
        );

        res.json({ ok: true, message: "Notificación creada correctamente" });
    } catch (error) {
        console.error("❌ Error creando notificación:", error);
        res.status(500).json({ ok: false, error: "Error interno del servidor" });
    }
});

// ===============================================
// 2️⃣ Listar notificaciones del usuario actual
// ===============================================
router.get("/", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        const [rows] = await conexion.execute(
            `SELECT id_notificacion, id_usuario, tipo, mensaje, enlace, fecha, leido
             FROM notificaciones
             WHERE id_usuario = ?
             ORDER BY fecha DESC`,
            [id_usuario]
        );

        res.json({ ok: true, notificaciones: rows });
    } catch (error) {
        console.error("❌ Error obteniendo notificaciones:", error);
        res.status(500).json({ ok: false, error: "Error interno" });
    }
});

// ===============================================
// 3️⃣ Marcar una notificación como leída
// ===============================================
router.put("/leido/:id", validarSesion, async (req, res) => {
    const { id } = req.params;

    try {
        await conexion.execute(
            `UPDATE notificaciones
             SET leido = 1
             WHERE id_notificacion = ?`,
            [id]
        );

        res.json({ ok: true, message: "Notificación marcada como leída" });
    } catch (error) {
        console.error("❌ Error marcando notificación:", error);
        res.status(500).json({ ok: false, error: "Error interno" });
    }
});

// ===============================================
// 4️⃣ Marcar todas como leídas
// ===============================================
router.put("/leido-todas", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        await conexion.execute(
            `UPDATE notificaciones
             SET leido = 1
             WHERE id_usuario = ?`,
            [id_usuario]
        );

        res.json({ ok: true, message: "Todas las notificaciones marcadas como leídas" });
    } catch (error) {
        console.error("❌ Error al marcar todas:", error);
        res.status(500).json({ ok: false, error: "Error interno" });
    }
});

// ===============================================
// 5️⃣ Eliminar una notificación
// ===============================================
router.delete("/eliminar/:id", validarSesion, async (req, res) => {
    const { id } = req.params;

    try {
        await conexion.execute(
            `DELETE FROM notificaciones
             WHERE id_notificacion = ? AND id_usuario = ?`,
            [id, req.session.user.id]
        );

        res.json({ ok: true, message: "Notificación eliminada" });
    } catch (error) {
        console.error("❌ Error eliminando notificación:", error);
        res.status(500).json({ ok: false, error: "Error interno" });
    }
});

// ===============================================
// 6️⃣ Eliminar todas las notificaciones
// ===============================================
router.delete("/eliminar-todas", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        await conexion.execute(
            `DELETE FROM notificaciones
             WHERE id_usuario = ?`,
            [id_usuario]
        );

        res.json({ ok: true, message: "Todas las notificaciones eliminadas" });
    } catch (error) {
        console.error("❌ Error eliminando todas:", error);
        res.status(500).json({ ok: false, error: "Error interno" });
    }
});

module.exports = router;
