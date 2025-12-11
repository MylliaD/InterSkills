// usuario.js
// Gestión del perfil del usuario en InterSkills

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");
const multer = require("multer");
const path = require("path");

const router = Router();

// ================================
// 📌 CONFIGURACIÓN MULTER PARA LA FOTO
// ================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    const nombreArchivo = Date.now() + path.extname(file.originalname);
    cb(null, nombreArchivo);
  }
});

const upload = multer({ storage });

// ================================
// 📌 1. OBTENER PERFIL COMPLETO DE UN USUARIO
// ================================
router.get("/:id_usuario", validarSesion, async (req, res) => {
  const { id_usuario } = req.params;

  try {
    // 1. Datos principales
    const [usuarioRows] = await conexion.execute(
      `SELECT id_usuario, username, nombre, correo, telefono, fecha_nacimiento,
              foto_perfil, biografia, ubicacion, nomenclatura, barrio, localidad,
              verificado, reputacion, fecha_registro
       FROM Usuarios
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    if (usuarioRows.length === 0) {
      return res.status(404).json({ ok: false, error: "Usuario no encontrado" });
    }

    const usuario = usuarioRows[0];

    // 2. Redes Sociales (TU TABLA TIENE "link", NO "enlace")
    const [redes] = await conexion.execute(
      `SELECT id_red, plataforma, enlace
       FROM RedesSociales
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    // 3. Experiencia Profesional (SEGÚN TU TABLA REAL)
    const [experiencia] = await conexion.execute(
      `SELECT id_experiencia, empresa, tiempo_servicio, descripcion
       FROM ExperienciaProfesional
       WHERE id_usuario = ?`,
      [id_usuario]
    );

    // 4. Habilidades del usuario
    const [habilidades] = await conexion.execute(
      `SELECT uh.id_habilidad, h.nombre_habilidad, h.descripcion AS desc_habilidad,
              uh.nivel
       FROM Usuario_Habilidad uh
       INNER JOIN Habilidades h ON uh.id_habilidad = h.id_habilidad
       WHERE uh.id_usuario = ?`,
      [id_usuario]
    );

    // 5. Respuesta final
    res.json({
      ok: true,
      data: {
        usuario,
        redes,
        experiencia,
        habilidades
      }
    });
  } catch (error) {
    console.error("Error al obtener perfil completo:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// ================================
// 📌 2. ACTUALIZAR PERFIL (DATOS BÁSICOS)
// ================================
router.put("/:id_usuario", validarSesion, async (req, res) => {
  const { id_usuario } = req.params;

  // Destructuring de datos enviados por el frontend
  let {
    nombre,
    telefono,
    fecha_nacimiento,
    biografia,
    ubicacion,
    nomenclatura,
    barrio,
    localidad
  } = req.body;

  // 🔥 Convertir undefined → null (SOLUCIÓN DEFINITIVA)
  nombre = nombre ?? null;
  telefono = telefono ?? null;
  fecha_nacimiento = fecha_nacimiento ?? null;
  biografia = biografia ?? null;
  ubicacion = ubicacion ?? null;
  nomenclatura = nomenclatura ?? null;
  barrio = barrio ?? null;
  localidad = localidad ?? null;

  try {
    const [result] = await conexion.execute(
      `UPDATE Usuarios SET
          nombre = ?, telefono = ?, fecha_nacimiento = ?, biografia = ?,
          ubicacion = ?, nomenclatura = ?, barrio = ?, localidad = ?
       WHERE id_usuario = ?`,
      [
        nombre,
        telefono,
        fecha_nacimiento,
        biografia,
        ubicacion,
        nomenclatura,
        barrio,
        localidad,
        id_usuario
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, error: "Usuario no encontrado" });
    }

    res.json({ ok: true, message: "Perfil actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar perfil:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// ================================
// 📌 3. ACTUALIZAR FOTO DE PERFIL
// ================================
router.put("/foto/:id_usuario", validarSesion, upload.single("foto"), async (req, res) => {
  const { id_usuario } = req.params;

  if (!req.file) {
    return res.status(400).json({ ok: false, error: "No se envió ninguna imagen" });
  }

  try {
    const rutaFoto = `/uploads/${req.file.filename}`;

    const [result] = await conexion.execute(
      `UPDATE Usuarios SET foto_perfil = ? WHERE id_usuario = ?`,
      [rutaFoto, id_usuario]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, error: "Usuario no encontrado" });
    }

    res.json({
      ok: true,
      message: "Foto de perfil actualizada correctamente",
      foto: rutaFoto
    });
  } catch (error) {
    console.error("Error al actualizar foto:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// ================================
// 📌 EXPORTAR RUTAS
// ================================
module.exports = router;
