// categorias.js
// ==========================================================
// 📚 CRUD de Categorías - Proyecto InterSkills
// ==========================================================

const express = require("express");
const router = express.Router();
const conexion = require("../base_datos/conexion");

// ==========================================================
// 1️⃣ Obtener TODAS las categorías
// ==========================================================
router.get("/", async (req, res) => {
  try {
    const [rows] = await conexion.execute(
      "SELECT id_categoria, nombre_categoria FROM categorias ORDER BY nombre_categoria ASC"
    );

    res.json({ ok: true, categorias: rows });
  } catch (error) {
    console.error("❌ Error obteniendo categorías:", error);
    res.status(500).json({ ok: false, error: "Error interno" });
  }
});

// ==========================================================
// 2️⃣ Obtener categoría por ID
// ==========================================================
router.get("/:id_categoria", async (req, res) => {
  const { id_categoria } = req.params;

  try {
    const [rows] = await conexion.execute(
      "SELECT * FROM categorias WHERE id_categoria = ?",
      [id_categoria]
    );

    if (rows.length === 0) {
      return res.json({ ok: false, error: "Categoría no encontrada" });
    }

    res.json({ ok: true, categoria: rows[0] });
  } catch (error) {
    console.error("❌ Error obteniendo categoría por ID:", error);
    res.status(500).json({ ok: false, error: "Error interno" });
  }
});

// ==========================================================
// 3️⃣ Crear nueva categoría
// ==========================================================
router.post("/crear", async (req, res) => {
  const { nombre_categoria } = req.body;

  if (!nombre_categoria) {
    return res.status(400).json({ ok: false, error: "Nombre obligatorio" });
  }

  try {
    // Validar duplicado
    const [existe] = await conexion.execute(
      "SELECT id_categoria FROM categorias WHERE nombre_categoria = ?",
      [nombre_categoria]
    );

    if (existe.length > 0) {
      return res.json({
        ok: false,
        error: "La categoría ya existe"
      });
    }

    // Insertar categoría
    await conexion.execute(
      "INSERT INTO categorias (nombre_categoria) VALUES (?)",
      [nombre_categoria]
    );

    res.json({ ok: true, message: "Categoría creada correctamente" });
  } catch (error) {
    console.error("❌ Error creando categoría:", error);
    res.status(500).json({ ok: false, error: "Error interno" });
  }
});

// ==========================================================
// 4️⃣ Editar categoría
// ==========================================================
router.put("/editar/:id_categoria", async (req, res) => {
  const { id_categoria } = req.params;
  const { nombre_categoria } = req.body;

  if (!nombre_categoria) {
    return res.status(400).json({ ok: false, error: "Nombre obligatorio" });
  }

  try {
    // Editar categoría
    await conexion.execute(
      "UPDATE categorias SET nombre_categoria = ? WHERE id_categoria = ?",
      [nombre_categoria, id_categoria]
    );

    res.json({ ok: true, message: "Categoría actualizada correctamente" });
  } catch (error) {
    console.error("❌ Error editando categoría:", error);
    res.status(500).json({ ok: false, error: "Error interno" });
  }
});

// ==========================================================
// 5️⃣ Eliminar categoría
// ==========================================================
router.delete("/eliminar/:id_categoria", async (req, res) => {
  const { id_categoria } = req.params;

  try {
    await conexion.execute(
      "DELETE FROM categorias WHERE id_categoria = ?",
      [id_categoria]
    );

    res.json({ ok: true, message: "Categoría eliminada correctamente" });
  } catch (error) {
    console.error("❌ Error eliminando categoría:", error);
    res.status(500).json({ ok: false, error: "Error interno" });
  }
});

module.exports = router;
