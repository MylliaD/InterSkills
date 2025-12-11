const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");
const { query } = require("express-validator");
const validarCampos = require("../middleware/validarcampos");

const router = Router();

/**
 * GET /api/buscar?q=
 * Buscador global (usuarios, habilidades, categorías)
 */
router.get(
  "/",
  validarSesion,
  [
    query("q")
      .trim()
      .notEmpty().withMessage("El parámetro q es obligatorio")
      .isLength({ min: 2 }).withMessage("Debe buscar al menos 2 caracteres"),
  ],
  validarCampos,
  async (req, res) => {
    const { q } = req.query;
    const like = `%${q}%`;

    try {
      /* =============================
         🔍 USUARIOS (con relevancia)
         ============================= */
      const [usuarios] = await conexion.execute(
        `SELECT 
            id_usuario, nombre, username, correo,
            CASE
              WHEN nombre = ? THEN 10
              WHEN username = ? THEN 10
              WHEN nombre LIKE ? THEN 5
              WHEN username LIKE ? THEN 5
              WHEN correo LIKE ? THEN 3
              ELSE 1
            END AS relevancia
        FROM Usuarios
        WHERE nombre LIKE ? OR username LIKE ? OR correo LIKE ?
        ORDER BY relevancia DESC
        LIMIT 20`,
        [q, q, like, like, like, like, like, like]
      );

      /* =============================
         🔍 HABILIDADES
         ============================= */
      const [habilidades] = await conexion.execute(
        `SELECT 
            h.id_habilidad, h.nombre_habilidad, c.nombre_categoria,
            CASE
              WHEN h.nombre_habilidad = ? THEN 10
              WHEN h.nombre_habilidad LIKE ? THEN 5
              WHEN c.nombre_categoria LIKE ? THEN 3
              ELSE 1
            END AS relevancia
         FROM Habilidades h
         INNER JOIN Categorias c ON h.id_categoria = c.id_categoria
         WHERE h.nombre_habilidad LIKE ? OR c.nombre_categoria LIKE ?
         ORDER BY relevancia DESC
         LIMIT 20`,
        [q, like, like, like, like]
      );

      /* =============================
         🔍 CATEGORÍAS
         ============================= */
      const [categorias] = await conexion.execute(
        `SELECT 
            id_categoria, nombre_categoria,
            CASE
                WHEN nombre_categoria = ? THEN 10
                WHEN nombre_categoria LIKE ? THEN 5
                ELSE 1
            END AS relevancia
         FROM Categorias
         WHERE nombre_categoria LIKE ?
         ORDER BY relevancia DESC
         LIMIT 20`,
        [q, like, like]
      );

      res.json({
        ok: true,
        resultados: {
          usuarios,
          habilidades,
          categorias,
        },
      });

    } catch (error) {
      console.error("Error en búsqueda global:", error);
      res
        .status(500)
        .json({ ok: false, error: "Error interno del servidor" });
    }
  }
);

module.exports = router;
