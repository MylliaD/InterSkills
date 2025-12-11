// categoria_habilidad.js
// Obtener habilidades de una categoría

const { Router } = require("express");
const conexion = require("../base_datos/conexion");

const router = Router();

/**
 * GET /api/categoria_habilidad/:id_categoria
 * Lista las habilidades que pertenecen a una categoría
 */
router.get("/:id_categoria", async (req, res) => {
  const { id_categoria } = req.params;

  try {
    const [rows] = await conexion.execute(
      `SELECT h.id_habilidad, h.nombre_habilidad, h.descripcion
       FROM Categoria_Habilidad ch
       INNER JOIN Habilidades h ON ch.id_habilidad = h.id_habilidad
       WHERE ch.id_categoria = ?`,
      [id_categoria]
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener habilidades por categoría:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

module.exports = router;
