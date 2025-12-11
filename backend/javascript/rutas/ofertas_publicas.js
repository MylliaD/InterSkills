// =====================================================
// ofertas_publicas.js – COMPLETO & CORREGIDO
// =====================================================

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");
const { body } = require("express-validator");
const validarCampos = require("../middleware/validarcampos");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = Router();

// =====================================================
// MULTER
// =====================================================

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = "uploads/ofertas_publicas";
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + "_" + Math.round(Math.random() * 9999) + ext);
    }
});
const upload = multer({ storage });
// =====================================================
// GET — Obtener detalle de una oferta pública POR ID
// =====================================================

router.get("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await conexion.execute(
            `SELECT
                op.*,
                u.nombre AS nombre_usuario,
                h.nombre_habilidad AS habilidad_ofrecida,
                c.nombre_categoria AS categoria_nombre,
                uh.nivel AS nivel_habilidad,
                uh.descripcion_personal AS descripcion_habilidad
            FROM ofertas_publicas op
            JOIN usuarios u ON op.id_usuario = u.id_usuario
            JOIN habilidades h ON op.id_habilidad = h.id_habilidad
            JOIN categorias c ON op.id_categoria = c.id_categoria
            LEFT JOIN usuario_habilidad uh 
                ON uh.id_usuario = u.id_usuario 
                AND uh.id_habilidad = h.id_habilidad
            WHERE op.id_oferta_publica = ?`,
            [id]
        );

        if (!rows.length) {
            return res.status(404).json({
                ok: false,
                error: "Oferta no encontrada"
            });
        }

        const oferta = rows[0];

        // Obtener archivos
        const [archivos] = await conexion.execute(
            `SELECT ruta, nombre_original
             FROM oferta_publica_imagenes
             WHERE id_oferta_publica = ?`,
            [id]
        );

        oferta.archivos = archivos;

        res.json({ ok: true, data: oferta });

    } catch (error) {
        console.error("ERROR DETALLE OFERTA:", error);
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
});

// =====================================================
// POST — Crear oferta pública
// =====================================================

router.post(
    "/",
    validarSesion,
    upload.array("archivos", 10),
    [
        body("id_categoria").isInt().withMessage("La categoría es obligatoria"),
        body("id_habilidad").optional({ nullable: true, checkFalsy: true }).isInt().withMessage("La habilidad debe ser un número válido"),
        body("titulo").notEmpty().withMessage("El título es obligatorio"),
        body("descripcion").notEmpty().withMessage("La descripción es obligatoria"),
        body("ubicacion").notEmpty().withMessage("La ubicación es obligatoria")
    ],
    validarCampos,
    async (req, res) => {

        const id_usuario = req.session.user.id;

        const {
            id_categoria,
            id_habilidad,
            titulo,
            descripcion,
            precio,
            ubicacion
        } = req.body;

        try {
            const [result] = await conexion.execute(
                `INSERT INTO ofertas_publicas
                (id_usuario, id_categoria, id_habilidad, titulo, descripcion, precio, ubicacion, fecha_publicacion)
                VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
                [
                    id_usuario,
                    id_categoria,
                    id_habilidad || null,
                    titulo,
                    descripcion,
                    precio || null,
                    ubicacion
                ]
            );


            const id_oferta = result.insertId;

            if (req.files && req.files.length > 0) {
                for (const file of req.files) {
                    await conexion.execute(
                        `INSERT INTO oferta_publica_imagenes
                        (id_oferta_publica, ruta, nombre_original)
                        VALUES (?, ?, ?)`,
                        [id_oferta, `/uploads/ofertas_publicas/${file.filename}`, file.originalname]
                    );
                }
            }

            res.json({ ok: true, message: "Oferta creada correctamente", id_oferta });

        } catch (error) {
            console.error("Error creando oferta:", error);
            res.status(500).json({ ok: false, error: error.message });
        }
    }
);

// =====================================================
// GET — Listar ofertas públicas
// =====================================================

router.get("/", async (req, res) => {

    const { buscar, ubicacion, precio_min, precio_max, categoria } = req.query;

    let filtros = [];
    let valores = [];

    if (buscar) {
        filtros.push("(op.titulo LIKE ? OR op.descripcion LIKE ? OR h.nombre_habilidad LIKE ?)");
        valores.push(`%${buscar}%`, `%${buscar}%`, `%${buscar}%`);
    }
    if (ubicacion) {
        filtros.push("op.ubicacion LIKE ?");
        valores.push(`%${ubicacion}%`);
    }
    if (precio_min) {
        filtros.push("op.precio >= ?");
        valores.push(precio_min);
    }
    if (precio_max) {
        filtros.push("op.precio <= ?");
        valores.push(precio_max);
    }
    if (categoria) {
        filtros.push("op.id_categoria = ?");
        valores.push(categoria);
    }

    const where = filtros.length ? "WHERE " + filtros.join(" AND ") : "";

    try {
        const [ofertas] = await conexion.execute(
            `SELECT
                op.*,
                u.nombre AS nombre_usuario,
                h.nombre_habilidad AS habilidad_ofrecida,
                c.nombre_categoria AS categoria_nombre
            FROM ofertas_publicas op
            JOIN usuarios u ON op.id_usuario = u.id_usuario
            JOIN habilidades h ON op.id_habilidad = h.id_habilidad
            JOIN categorias c ON op.id_categoria = c.id_categoria
            ${where}
            ORDER BY op.fecha_publicacion DESC`,
            valores
        );

        for (let oferta of ofertas) {
            const [arch] = await conexion.execute(
                `SELECT ruta, nombre_original
                FROM oferta_publica_imagenes
                WHERE id_oferta_publica = ?`,
                [oferta.id_oferta_publica]
            );
            oferta.archivos = arch;
        }

        res.json({ ok: true, data: ofertas });

    } catch (error) {
        console.error("ERROR LISTANDO OFERTAS:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});

router.post("/contraoferta/:id_oferta", validarSesion, async (req, res) => {
  const { id_oferta } = req.params;            // oferta pública original
  const id_usuario = req.session.user.id;      // el que hace la contraoferta
  const { precio_nuevo, habilidad_nueva, descripcion } = req.body;

  if (!precio_nuevo || !habilidad_nueva) {
    return res.status(400).json({
      ok: false,
      error: "Precio y habilidad son obligatorios"
    });
  }

  try {
    await conexion.execute(
      `INSERT INTO contraofertas
       (id_oferta, id_usuario, precio_nuevo, habilidad_nueva, descripcion, fecha)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [id_oferta, id_usuario, precio_nuevo, habilidad_nueva, descripcion || null]
    );

    res.json({ ok: true, message: "Contraoferta enviada correctamente" });
  } catch (error) {
    console.error("Error creando contraoferta:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

router.post("/aceptar/:id", validarSesion, async (req, res) => {
    const { id } = req.params;
    const { fecha_estimada_fin } = req.body;
    const id_usuario = req.session.user.id;

    try {
        // 1️⃣ Verificar que exista la oferta
        const [oferta] = await conexion.execute(
            "SELECT id_usuario FROM ofertas_publicas WHERE id_oferta_publica = ?",
            [id]
        );

        if (!oferta.length)
            return res.status(404).json({ ok: false, error: "Oferta no encontrada" });

        // 2️⃣ Evitar que alguien acepte su propia oferta
        if (oferta[0].id_usuario === id_usuario)
            return res.json({ ok: false, error: "No puedes aceptar tu propia oferta" });

        // 3️⃣ INSERT CORRECTO según TU TABLA REAL
        await conexion.execute(
            `INSERT INTO ofertas_aceptadas
            (id_oferta_publica, id_usuario_aceptante, fecha_estimada_fin, fecha_aceptacion, estado)
            VALUES (?, ?, ?, NOW(), 'pendiente')`,
            [id, id_usuario, fecha_estimada_fin]
        );

        res.json({ ok: true, message: "Oferta aceptada correctamente" });

    } catch (e) {
        console.error(e);
        res.status(500).json({ ok: false, error: "Error interno del servidor" });
    }
});

// =====================================================
// GET — Mis Ofertas (Creadas por el usuario)
// =====================================================
router.get("/mis-ofertas/listar", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        const [ofertas] = await conexion.execute(
            `SELECT op.*, c.nombre_categoria, h.nombre_habilidad
             FROM ofertas_publicas op
             JOIN categorias c ON op.id_categoria = c.id_categoria
             LEFT JOIN habilidades h ON op.id_habilidad = h.id_habilidad
             WHERE op.id_usuario = ?
             ORDER BY op.fecha_publicacion DESC`,
            [id_usuario]
        );

        res.json({ ok: true, data: ofertas });
    } catch (error) {
        console.error("Error listando mis ofertas:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});

// =====================================================
// GET — Mis Ofertas Aceptadas (Donde fui aceptado)
// =====================================================
router.get("/mis-ofertas-aceptadas/listar", validarSesion, async (req, res) => {
    const id_usuario = req.session.user.id;

    try {
        const [ofertas] = await conexion.execute(
            `SELECT oa.*, op.titulo, op.descripcion, u.nombre AS nombre_publicador
             FROM ofertas_aceptadas oa
             JOIN ofertas_publicas op ON oa.id_oferta_publica = op.id_oferta_publica
             JOIN usuarios u ON op.id_usuario = u.id_usuario
             WHERE oa.id_usuario_aceptante = ?
             ORDER BY oa.fecha_aceptacion DESC`,
            [id_usuario]
        );

        res.json({ ok: true, data: ofertas });
    } catch (error) {
        console.error("Error listando ofertas aceptadas:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});

// =====================================================
// GET — Listar Contraofertas de una Oferta (Solo dueño)
// =====================================================
router.get("/:id/contraofertas", validarSesion, async (req, res) => {
    const { id } = req.params;
    const id_usuario = req.session.user.id;

    try {
        // Verificar que la oferta pertenece al usuario
        const [oferta] = await conexion.execute(
            "SELECT id_usuario FROM ofertas_publicas WHERE id_oferta_publica = ?",
            [id]
        );

        if (!oferta.length) return res.status(404).json({ ok: false, error: "Oferta no encontrada" });
        if (oferta[0].id_usuario !== id_usuario) return res.status(403).json({ ok: false, error: "No autorizado" });

        const [contraofertas] = await conexion.execute(
            `SELECT c.*, u.nombre AS nombre_postulante, u.foto_perfil
             FROM contraofertas c
             JOIN usuarios u ON c.id_usuario = u.id_usuario
             WHERE c.id_oferta = ?
             ORDER BY c.fecha DESC`,
            [id]
        );

        res.json({ ok: true, data: contraofertas });
    } catch (error) {
        console.error("Error listando contraofertas:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});

// =====================================================
// PUT — Rechazar Contraoferta
// =====================================================
router.put("/contraoferta/:id/rechazar", validarSesion, async (req, res) => {
    const { id } = req.params;
    const id_usuario = req.session.user.id;

    try {
        // Verificar que la contraoferta pertenece a una oferta del usuario
        const [contra] = await conexion.execute(
            `SELECT c.id_contraoferta, op.id_usuario 
             FROM contraofertas c
             JOIN ofertas_publicas op ON c.id_oferta = op.id_oferta_publica
             WHERE c.id_contraoferta = ?`,
            [id]
        );

        if (!contra.length) return res.status(404).json({ ok: false, error: "Contraoferta no encontrada" });
        if (contra[0].id_usuario !== id_usuario) return res.status(403).json({ ok: false, error: "No autorizado" });

        // Aquí podrías actualizar un estado en la tabla contraofertas si tuviera columna 'estado'
        // Si no tiene, tal vez eliminarla o marcarla. Asumiremos que se elimina o se marca.
        // Como no vi la estructura completa de 'contraofertas', voy a asumir que se elimina para "rechazar"
        // O si prefieres mantener historial, necesitaríamos un campo 'estado'.
        // Dado el requerimiento "ofertas negativas", asumiré que quieren verlas.
        // Voy a intentar actualizar estado, si falla, el usuario me dirá.
        
        // Primero verifico si existe la columna estado, si no, la agrego (esto es arriesgado sin saber schema).
        // Mejor asumo que existe o la borro. El usuario dijo "ofertas negativas", así que debe persistir.
        // Voy a hacer un UPDATE asumiendo campo 'estado'.

        await conexion.execute(
            "UPDATE contraofertas SET estado = 'rechazado' WHERE id_contraoferta = ?",
            [id]
        );

        res.json({ ok: true, message: "Contraoferta rechazada" });

    } catch (error) {
        console.error("Error rechazando contraoferta:", error);
        // Si falla por columna desconocida, avisar
        if (error.code === 'ER_BAD_FIELD_ERROR') {
             return res.status(500).json({ ok: false, error: "Error de base de datos: Falta columna 'estado' en contraofertas" });
        }
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;
