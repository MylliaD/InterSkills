// backend/javascript/rutas/contacto.js

const { Router } = require("express");
const transporter = require("../base_datos/emailConfig");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = Router();

console.log("✅ CARGANDO RUTAS DE CONTACTO");

// =====================================================
// TEST
// =====================================================
router.get("/test", (req, res) => {
  res.json({ ok: true, msg: "Rutas de contacto funcionando" });
});

// =====================================================
// POST /api/contacto  -> formulario público de contacto
// =====================================================
router.post("/", async (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    return res.status(400).json({ ok: false, error: "Faltan datos" });
  }

  try {
    await transporter.sendMail({
      from: `"Formulario InterSkill" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // correo del proyecto
      subject: `Nuevo mensaje de contacto - ${nombre}`,
      text: `
Nombre: ${nombre}
Correo: ${correo}

Mensaje:
${mensaje}
      `,
    });

    return res.json({
      ok: true,
      message: "Mensaje enviado correctamente",
    });
  } catch (error) {
    console.error("Error enviando mensaje:", error);
    return res
      .status(500)
      .json({ ok: false, error: "No se pudo enviar el mensaje" });
  }
});

// =====================================================
// POST /api/contacto/usuario  -> correo entre usuarios
// =====================================================
router.post("/usuario", validarSesion, async (req, res) => {
  const { id_destinatario, asunto, mensaje } = req.body;
  const remitente = req.session.user; // { id, nombre, correo, ... }

  if (!id_destinatario || !mensaje) {
    return res.status(400).json({ ok: false, error: "Faltan datos" });
  }

  try {
    const [dest] = await conexion.execute(
      "SELECT correo, nombre FROM usuarios WHERE id_usuario = ?",
      [id_destinatario]
    );

    if (!dest.length) {
      return res
        .status(404)
        .json({ ok: false, error: "Usuario no encontrado" });
    }

    const destinatario = dest[0];

    await transporter.sendMail({
      from: `"InterSkills - Mensaje de ${remitente.nombre}" <${process.env.EMAIL_USER}>`,
      to: destinatario.correo,
      replyTo: remitente.correo,
      subject: `Nuevo mensaje de ${remitente.nombre}: ${asunto || "Sin asunto"}`,
      text: `
Hola ${destinatario.nombre},

${remitente.nombre} te ha enviado un mensaje a través de InterSkills:

--------------------------------------------------
${mensaje}
--------------------------------------------------

Puedes responder a este correo para contactar directamente.
      `,
    });

    res.json({ ok: true, message: "Mensaje enviado al usuario" });
  } catch (error) {
    console.error("Error enviando mensaje a usuario:", error);
    res
      .status(500)
      .json({ ok: false, error: "No se pudo enviar el mensaje" });
  }
});

// =====================================================
// WHATSAPP
// =====================================================

// POST /api/contacto/whatsapp
// Guarda que el usuario actual contactó a otro por WhatsApp
router.post("/whatsapp", validarSesion, async (req, res) => {
  const { id_destinatario } = req.body;
  const id_usuario_origen = req.session.user.id; // 🔹 corregido

  if (!id_destinatario) {
    return res
      .status(400)
      .json({ ok: false, error: "Falta ID del destinatario" });
  }

  try {
    // 1. Obtener datos del destinatario
    const [dest] = await conexion.execute(
      "SELECT nombre, telefono FROM usuarios WHERE id_usuario = ?",
      [id_destinatario]
    );

    if (dest.length === 0) {
      return res.status(404).json({ ok: false, error: "Usuario no encontrado" });
    }

    const { nombre, telefono } = dest[0];

    if (!telefono) {
      return res.status(400).json({
        ok: false,
        error: "El usuario no tiene teléfono registrado",
      });
    }

    // 2. Verificar si ya existe contacto
    const [existe] = await conexion.execute(
      "SELECT id_contacto FROM contactos_whatsapp WHERE id_usuario_origen = ? AND id_usuario_destino = ?",
      [id_usuario_origen, id_destinatario]
    );

    if (existe.length > 0) {
      // actualizar fecha
      await conexion.execute(
        "UPDATE contactos_whatsapp SET fecha_contacto = CURRENT_TIMESTAMP WHERE id_contacto = ?",
        [existe[0].id_contacto]
      );
    } else {
      // insertar nuevo
      await conexion.execute(
        "INSERT INTO contactos_whatsapp (id_usuario_origen, id_usuario_destino, telefono_destino, nombre_destino) VALUES (?, ?, ?, ?)",
        [id_usuario_origen, id_destinatario, telefono, nombre]
      );
    }

    res.json({
      ok: true,
      telefono,
      nombre,
      message: "Contacto guardado y listo para WhatsApp",
    });
  } catch (error) {
    console.error("Error guardando contacto WhatsApp:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// GET /api/contacto/whatsapp/mis-contactos
// Devuelve la lista de contactos que este usuario ha abierto por WhatsApp
router.get("/whatsapp/mis-contactos", validarSesion, async (req, res) => {
  const id_usuario = req.session.user.id; // 🔹 corregido

  try {
    const [contactos] = await conexion.execute(
      `SELECT c.*, u.foto_perfil
       FROM contactos_whatsapp c
       LEFT JOIN usuarios u ON c.id_usuario_destino = u.id_usuario
       WHERE c.id_usuario_origen = ?
       ORDER BY c.fecha_contacto DESC`,
      [id_usuario]
    );

    res.json({ ok: true, contactos });
  } catch (error) {
    console.error("Error obteniendo contactos:", error);
    res.status(500).json({
      ok: false,
      error: "Error del servidor: " + error.message,
    });
  }
});

module.exports = router;
