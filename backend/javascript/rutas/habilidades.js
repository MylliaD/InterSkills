// habilidades.js
// CRUD del catálogo global de habilidades del sistema

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = Router();

/**
 * GET /api/habilidades
 * Lista TODAS las habilidades del catálogo global
 */
router.get("/", async (req, res) => {
  try {
    const [rows] = await conexion.execute(
      `SELECT h.id_habilidad, h.nombre_habilidad, h.descripcion, c.nombre_categoria
       FROM Habilidades h
       INNER JOIN Categorias c ON h.id_categoria = c.id_categoria
       ORDER BY h.nombre_habilidad ASC`
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener habilidades:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * POST /api/habilidades/crear
 * Crear una habilidad global
 */
router.post("/crear", validarSesion, async (req, res) => {
  const { nombre_habilidad, id_categoria, descripcion } = req.body;

  try {
    if (!nombre_habilidad || !id_categoria) {
      return res.status(400).json({ ok: false, error: "Datos incompletos" });
    }

    const [existe] = await conexion.execute(
      "SELECT * FROM Habilidades WHERE nombre_habilidad = ?",
      [nombre_habilidad]
    );

    if (existe.length > 0) {
      return res.status(400).json({
        ok: false,
        error: "La habilidad ya existe"
      });
    }

    await conexion.execute(
      `INSERT INTO Habilidades (nombre_habilidad, id_categoria, descripcion)
       VALUES (?, ?, ?)`,
      [nombre_habilidad, id_categoria, descripcion || null]
    );

    res.status(201).json({ ok: true, message: "Habilidad creada" });
  } catch (error) {
    console.error("Error al crear habilidad:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/habilidades/:id_habilidad
 * Obtener una habilidad específica por ID
 */
router.get("/:id_habilidad", async (req, res) => {
  const { id_habilidad } = req.params;

  try {
    const [rows] = await conexion.execute(
      `SELECT h.id_habilidad, h.nombre_habilidad, h.descripcion, c.nombre_categoria
       FROM Habilidades h
       INNER JOIN Categorias c ON h.id_categoria = c.id_categoria
       WHERE h.id_habilidad = ?`,
      [id_habilidad]
    );

    if (rows.length === 0) {
      return res.status(404).json({ ok: false, error: "Habilidad no encontrada" });
    }

    res.json({ ok: true, data: rows[0] });
  } catch (error) {
    console.error("Error al obtener habilidad:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * PUT /api/habilidades/:id_habilidad
 * Editar una habilidad del catálogo
 */
router.put("/:id_habilidad", validarSesion, async (req, res) => {
  const { id_habilidad } = req.params;
  const { nombre_habilidad, id_categoria, descripcion } = req.body;

  try {
    const [result] = await conexion.execute(
      `UPDATE Habilidades
       SET nombre_habilidad = ?, id_categoria = ?, descripcion = ?
       WHERE id_habilidad = ?`,
      [nombre_habilidad, id_categoria, descripcion || null, id_habilidad]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, error: "Habilidad no encontrada" });
    }

    res.json({ ok: true, message: "Habilidad actualizada" });
  } catch (error) {
    console.error("Error al actualizar habilidad:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * DELETE /api/habilidades/:id_habilidad
 * Eliminar habilidad del catálogo
 */
router.delete("/:id_habilidad", validarSesion, async (req, res) => {
  const { id_habilidad } = req.params;

  try {
    const [result] = await conexion.execute(
      `DELETE FROM Habilidades WHERE id_habilidad = ?`,
      [id_habilidad]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, error: "Habilidad no encontrada" });
    }

    res.json({ ok: true, message: "Habilidad eliminada" });
  } catch (error) {
    console.error("Error al eliminar habilidad:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

module.exports = router;

