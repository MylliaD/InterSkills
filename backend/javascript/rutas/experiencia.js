// experiencia.js
// CRUD de experiencia profesional del usuario

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = Router();

/**
 * POST /api/experiencia
 * Crear experiencia profesional del usuario autenticado
 * ✔ Evita duplicados (misma empresa + cargo)
 */
router.post("/", validarSesion, async (req, res) => {
  const id_usuario = req.session.user.id;
  const { empresa, cargo, descripcion, fecha_inicio, fecha_fin } = req.body;

  try {
    if (!empresa || !cargo || !fecha_inicio) {
      return res.status(400).json({
        ok: false,
        error: "Empresa, cargo y fecha de inicio son obligatorios"
      });
    }

    // 🔥 Evitar duplicados: misma empresa + mismo cargo
    const [duplicado] = await conexion.execute(
      `SELECT id_experiencia FROM ExperienciaProfesional
       WHERE id_usuario = ? AND empresa = ? AND cargo = ?`,
      [id_usuario, empresa, cargo]
    );

    if (duplicado.length > 0) {
      return res.status(400).json({
        ok: false,
        error: "Ya registraste esta experiencia (empresa + cargo)"
      });
    }

    await conexion.execute(
      `INSERT INTO ExperienciaProfesional
       (id_usuario, empresa, cargo, descripcion, fecha_inicio, fecha_fin)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        id_usuario,
        empresa,
        cargo,
        descripcion || null,
        fecha_inicio,
        fecha_fin || null
      ]
    );

    res.status(201).json({ ok: true, message: "Experiencia creada correctamente" });
  } catch (error) {
    console.error("Error al crear experiencia:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/experiencia/mias
 * Obtener experiencia del usuario autenticado
 */
router.get("/mias", validarSesion, async (req, res) => {
  const id_usuario = req.session.user.id;

  try {
    const [rows] = await conexion.execute(
      `SELECT id_experiencia, empresa, cargo, descripcion, fecha_inicio, fecha_fin
       FROM ExperienciaProfesional
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener experiencia:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/experiencia/usuario/:id_usuario
 * Obtener experiencia profesional de otro usuario
 */
router.get("/usuario/:id_usuario", async (req, res) => {
  const { id_usuario } = req.params;

  try {
    const [rows] = await conexion.execute(
      `SELECT id_experiencia, empresa, cargo, descripcion, fecha_inicio, fecha_fin
       FROM ExperienciaProfesional
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener experiencia de usuario:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * PUT /api/experiencia/:id_experiencia
 * Editar experiencia profesional
 * ✔ Evita duplicar empresa + cargo al editar
 */
router.put("/:id_experiencia", validarSesion, async (req, res) => {
  const { id_experiencia } = req.params;
  const id_usuario = req.session.user.id;
  const { empresa, cargo, descripcion, fecha_inicio, fecha_fin } = req.body;

  try {
    // Confirmar que pertenece al usuario
    const [verificar] = await conexion.execute(
      `SELECT id_usuario FROM ExperienciaProfesional WHERE id_experiencia = ?`,
      [id_experiencia]
    );

    if (verificar.length === 0 || verificar[0].id_usuario !== id_usuario) {
      return res.status(403).json({ ok: false, error: "No puedes editar esta experiencia" });
    }

    // ✔ Evitar duplicados si cambia a una combinación ya existente
    const [duplicado] = await conexion.execute(
      `SELECT id_experiencia FROM ExperienciaProfesional
       WHERE id_usuario = ? AND empresa = ? AND cargo = ? AND id_experiencia != ?`,
      [id_usuario, empresa, cargo, id_experiencia]
    );

    if (duplicado.length > 0) {
      return res.status(400).json({
        ok: false,
        error: "Ya tienes otra experiencia con esta empresa y cargo"
      });
    }

    await conexion.execute(
      `UPDATE ExperienciaProfesional
       SET empresa = ?, cargo = ?, descripcion = ?, fecha_inicio = ?, fecha_fin = ?
       WHERE id_experiencia = ?`,
      [
        empresa,
        cargo,
        descripcion || null,
        fecha_inicio,
        fecha_fin || null,
        id_experiencia
      ]
    );

    res.json({ ok: true, message: "Experiencia actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar experiencia:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * DELETE /api/experiencia/:id_experiencia
 * Eliminar experiencia profesional
 */
router.delete("/:id_experiencia", validarSesion, async (req, res) => {
  const { id_experiencia } = req.params;
  const id_usuario = req.session.user.id;

  try {
    const [verificar] = await conexion.execute(
      `SELECT id_usuario FROM ExperienciaProfesional WHERE id_experiencia = ?`,
      [id_experiencia]
    );

    if (verificar.length === 0 || verificar[0].id_usuario !== id_usuario) {
      return res.status(403).json({
        ok: false,
        error: "No puedes eliminar esta experiencia"
      });
    }

    await conexion.execute(
      `DELETE FROM ExperienciaProfesional WHERE id_experiencia = ?`,
      [id_experiencia]
    );

    res.json({ ok: true, message: "Experiencia eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar experiencia:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

module.exports = router;
