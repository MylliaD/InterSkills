// redes.js
// CRUD de redes sociales del usuario

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = Router();

/**
 * POST /api/redes
 * Crear red social del usuario autenticado
 * ✔ Evita duplicado de la misma plataforma
 */
router.post("/", validarSesion, async (req, res) => {
  const id_usuario = req.session.user.id;
  const { plataforma, enlace } = req.body;

  try {
    if (!plataforma || !enlace) {
      return res.status(400).json({
        ok: false,
        error: "Plataforma y enlace son obligatorios"
      });
    }

    // 🔥 Verificar si ya existe esta plataforma para el usuario
    const [existe] = await conexion.execute(
      `SELECT id_red FROM RedesSociales
       WHERE id_usuario = ? AND plataforma = ?`,
      [id_usuario, plataforma]
    );

    if (existe.length > 0) {
      return res.status(400).json({
        ok: false,
        error: "Ya tienes registrada esta plataforma"
      });
    }

    // Guardar nueva red
    await conexion.execute(
      `INSERT INTO RedesSociales (id_usuario, plataforma, enlace)
       VALUES (?, ?, ?)`,
      [id_usuario, plataforma, enlace]
    );

    res.status(201).json({ ok: true, message: "Red social agregada correctamente" });
  } catch (error) {
    console.error("Error al agregar red social:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/redes/mias
 * Obtener redes del usuario autenticado
 */
router.get("/mias", validarSesion, async (req, res) => {
  const id_usuario = req.session.user.id;

  try {
    const [rows] = await conexion.execute(
      `SELECT id_red, plataforma, enlace
       FROM RedesSociales
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener redes:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/redes/usuario/:id_usuario
 * Obtener redes sociales de otro usuario (para ver perfil)
 */
router.get("/usuario/:id_usuario", async (req, res) => {
  const { id_usuario } = req.params;

  try {
    const [rows] = await conexion.execute(
      `SELECT id_red, plataforma, enlace
       FROM RedesSociales
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener redes del usuario:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * PUT /api/redes/:id_red
 * Editar red social
 * ✔ Evita cambiar la red a una plataforma duplicada
 */
router.put("/:id_red", validarSesion, async (req, res) => {
  const { id_red } = req.params;
  const id_usuario = req.session.user.id;
  const { plataforma, enlace } = req.body;

  try {
    // Validar que pertenece al usuario
    const [verificar] = await conexion.execute(
      `SELECT id_usuario FROM RedesSociales WHERE id_red = ?`,
      [id_red]
    );

    if (verificar.length === 0 || verificar[0].id_usuario !== id_usuario) {
      return res.status(403).json({ ok: false, error: "No puedes editar esta red" });
    }

    // 🔥 Evitar duplicados al editar
    const [duplicado] = await conexion.execute(
      `SELECT id_red FROM RedesSociales
       WHERE id_usuario = ? AND plataforma = ? AND id_red != ?`,
      [id_usuario, plataforma, id_red]
    );

    if (duplicado.length > 0) {
      return res.status(400).json({
        ok: false,
        error: "Ya tienes registrada otra red con esta plataforma"
      });
    }

    // Actualizar datos
    await conexion.execute(
      `UPDATE RedesSociales
       SET plataforma = ?, enlace = ?
       WHERE id_red = ?`,
      [plataforma, enlace, id_red]
    );

    res.json({ ok: true, message: "Red social actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar red:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * DELETE /api/redes/:id_red
 * Eliminar red social del usuario
 */
router.delete("/:id_red", validarSesion, async (req, res) => {
  const { id_red } = req.params;
  const id_usuario = req.session.user.id;

  try {
    const [verificar] = await conexion.execute(
      `SELECT id_usuario FROM RedesSociales WHERE id_red = ?`,
      [id_red]
    );

    if (verificar.length === 0 || verificar[0].id_usuario !== id_usuario) {
      return res.status(403).json({ ok: false, error: "No puedes eliminar esta red" });
    }

    await conexion.execute(
      `DELETE FROM RedesSociales WHERE id_red = ?`,
      [id_red]
    );

    res.json({ ok: true, message: "Red social eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar red:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

module.exports = router;
