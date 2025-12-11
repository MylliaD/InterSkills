// autenticar.js
// Registro, login con 2FA, sesión actual, logout y recuperación de contraseña

const { Router } = require("express");
const bcrypt = require("bcrypt");
const conexion = require("../base_datos/conexion");
const transporter = require("../base_datos/emailConfig");
const validarSesion = require("../middleware/validarsesion");

// 🔹 lógica adicional
const { registrarAccesoSospechoso } = require("../../logica/seguridad");
const { enviarCorreoIntentoSospechoso } = require("../../logica/correo");
const { crearNotificacion } = require("../../logica/notificaciones");


const router = Router();

// ================================
// 🔧 Helper: generar código de 6 dígitos
// ================================
function generarCodigo6() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ================================
// 📝 REGISTRO
// POST /api/autenticacion/registro
// ================================
router.post("/registro", async (req, res) => {
  const { username, nombre, correo, telefono, contrasena, fecha_nacimiento } = req.body;

  try {
    if (!username || !nombre || !correo || !contrasena) {
      return res.status(400).json({ ok: false, error: "Faltan datos obligatorios" });
    }

    // Validación de correo
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoValido.test(correo)) {
      return res.status(400).json({ ok: false, error: "Correo inválido" });
    }

    // Validación de fuerza de contraseña
    if (contrasena.length < 8) {
      return res
        .status(400)
        .json({ ok: false, error: "La contraseña debe tener al menos 8 caracteres" });
    }

    // Validación de edad (mínimo 18 años)
    if (fecha_nacimiento) {
      const fechaNacimientoDate = new Date(fecha_nacimiento);
      const hoy = new Date();
      let edad = hoy.getFullYear() - fechaNacimientoDate.getFullYear();
      const mes = hoy.getMonth() - fechaNacimientoDate.getMonth();
      
      if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimientoDate.getDate())) {
        edad--;
      }

      if (edad < 18) {
        return res.status(400).json({ 
          ok: false, 
          error: "Debes ser mayor de 18 años para registrarte" 
        });
      }
    }

    // Hashear contraseña
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(contrasena, salt);

    await conexion.execute(
      `INSERT INTO Usuarios (username, nombre, correo, telefono, contrasena, fecha_nacimiento)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [username, nombre, correo, telefono, hash, fecha_nacimiento || null]
    );

    res.status(201).json({ ok: true, message: "Usuario registrado correctamente" });
  } catch (error) {
    console.error("Error en registro:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// ================================
// 🔐 LOGIN CON 2FA + SEGURIDAD ANTES DEL 2FA
// POST /api/autenticacion/login
// ================================
router.post("/login", async (req, res) => {
  const { correo, contrasena } = req.body;

  try {
    if (!correo || !contrasena) {
      return res.status(400).json({ ok: false, error: "Correo y contraseña obligatorios" });
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoValido.test(correo)) {
      return res.status(400).json({ ok: false, error: "Correo inválido" });
    }

    // 1. Buscar usuario por correo
    const [userRows] = await conexion.execute(
      "SELECT * FROM Usuarios WHERE correo = ?",
      [correo]
    );

    if (userRows.length === 0) {
      // correo no existe -> acceso sospechoso
      await registrarAccesoSospechoso(null, req, "Intento de login con correo inexistente");
      return res.status(400).json({ ok: false, error: "Credenciales incorrectas" });
    }

    const user = userRows[0];

    // 2. Verificar si está bloqueado temporalmente
    if (user.fecha_bloqueo) {
      const ahora = new Date();
      const finBloqueo = new Date(user.fecha_bloqueo);

      if (ahora < finBloqueo) {
        return res.status(403).json({
          ok: false,
          error: `Cuenta bloqueada hasta ${finBloqueo.toLocaleString()}`
        });
      } else {
        // Si ya pasó el bloqueo, limpiamos
        await conexion.execute(
          "UPDATE Usuarios SET intentos_fallidos = 0, fecha_bloqueo = NULL WHERE id_usuario = ?",
          [user.id_usuario]
        );
        user.intentos_fallidos = 0;
        user.fecha_bloqueo = null;
      }
    }

    // 3. Verificar contraseña (bcrypt)
    const passwordValida = await bcrypt.compare(contrasena, user.contrasena);

    if (!passwordValida) {
      const nuevosIntentos = (user.intentos_fallidos || 0) + 1;

      // Actualizar intentos fallidos
      await conexion.execute(
        "UPDATE Usuarios SET intentos_fallidos = ? WHERE id_usuario = ?",
        [nuevosIntentos, user.id_usuario]
      );

      // Registrar en accesos_sospechosos
      await registrarAccesoSospechoso(
        user.id_usuario,
        req,
        "Contraseña incorrecta en intento de login"
      );

      // A partir de 3 intentos: correo + notificación interna
      if (nuevosIntentos === 3) {
        // correo al usuario
        await enviarCorreoIntentoSospechoso(user.correo, req.ip);

        // notificación interna
        await crearNotificacion(
          user.id_usuario,
          "Detectamos varios intentos fallidos de acceso a tu cuenta.",
          "seguridad",
          null
        );
      }

      // A partir de 6 intentos: bloqueo 15 min
      if (nuevosIntentos >= 6) {
        const fechaBloqueo = new Date();
        fechaBloqueo.setMinutes(fechaBloqueo.getMinutes() + 15);

        await conexion.execute(
          `UPDATE Usuarios
           SET fecha_bloqueo = ?
           WHERE id_usuario = ?`,
          [fechaBloqueo, user.id_usuario]
        );
      }

      return res.status(400).json({
        ok: false,
        error: `Contraseña incorrecta. Intentos fallidos: ${nuevosIntentos}`
      });
    }

    // 4. Si la contraseña es correcta → resetear intentos y bloqueo
    await conexion.execute(
      "UPDATE Usuarios SET intentos_fallidos = 0, fecha_bloqueo = NULL WHERE id_usuario = ?",
      [user.id_usuario]
    );

    // ================================
    // 🔐 A partir de aquí entra el 2FA (igual que lo tenías)
    // ================================
    const codigo2FA = generarCodigo6();
    const minutosValidez = 10;
    const email2FA = `2fa:${correo}`; // para diferenciar de los códigos de recuperación

    // Guardar código de 2FA en codigos_recuperacion
    await conexion.execute(
      `INSERT INTO codigos_recuperacion (email, codigo, expira_en, usado, usuario_id)
       VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? MINUTE), 0, ?)`,
      [email2FA, codigo2FA, minutosValidez, user.id_usuario]
    );

    // Enviar correo con el código 2FA
    await transporter.sendMail({
      from: `"InterSkills Soporte" <${process.env.EMAIL_USER}>`,
      to: correo,
      subject: "Código de verificación (2FA)",
      text: `Tu código de verificación es: ${codigo2FA}\nTiene una vigencia de ${minutosValidez} minutos.`,
    });

    // Guardar datos mínimos en sesión como "pendiente de 2FA"
    req.session.pending2FA = {
      id_usuario: user.id_usuario,
      nombre: user.nombre,
      correo: user.correo
    };

    // IMPORTANTE: aquí NO se crea req.session.user todavía
    return res.json({
      ok: true,
      requiere2FA: true,
      message: "Credenciales correctas. Se ha enviado un código de verificación a tu correo."
    });

  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// ================================
// ✅ VERIFICAR 2FA
// POST /api/autenticacion/verificar-2fa
// ================================
router.post("/verificar-2fa", async (req, res) => {
  const { codigo } = req.body;

  try {
    if (!codigo) {
      return res.status(400).json({ ok: false, error: "Código requerido" });
    }

    if (!req.session || !req.session.pending2FA) {
      return res.status(400).json({
        ok: false,
        error: "No hay un inicio de sesión pendiente de verificación"
      });
    }

    const { id_usuario, correo, nombre } = req.session.pending2FA;
    const email2FA = `2fa:${correo}`;

    // Buscar el código 2FA más reciente, no usado y no vencido
    const [rows] = await conexion.execute(
      `SELECT * FROM codigos_recuperacion
       WHERE email = ? AND usado = 0 AND expira_en > NOW()
       ORDER BY creado_en DESC
       LIMIT 1`,
      [email2FA]
    );

    if (rows.length === 0) {
      return res.status(400).json({
        ok: false,
        error: "No hay un código de verificación válido o ya expiró"
      });
    }

    const registro = rows[0];

    if (registro.codigo !== codigo) {
      return res.status(400).json({
        ok: false,
        error: "Código de verificación incorrecto"
      });
    }

    // Marcar código como usado
    await conexion.execute(
      `UPDATE codigos_recuperacion SET usado = 1 WHERE id_codigo = ?`,
      [registro.id_codigo]
    );

    // Crear la sesión completa del usuario
    req.session.user = {
      id: id_usuario,
      nombre,
      correo
      // aquí puedes agregar rol, foto, etc. si lo necesitas
    };

    // Limpiar pending2FA
    delete req.session.pending2FA;

    return res.json({
      ok: true,
      message: "Verificación 2FA correcta. Sesión iniciada.",
      user: req.session.user
    });

  } catch (error) {
    console.error("Error en /verificar-2fa:", error);
    return res.status(500).json({ ok: false, error: "Error del servidor" });
  }
});

// ================================
// 🔎 SESIÓN ACTUAL
// GET /api/autenticacion/sesion
// ================================
router.get("/sesion", (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ ok: true, user: req.session.user });
  }
  res.status(401).json({ ok: false });
});

// ================================
// 🚪 LOGOUT
// POST /api/autenticacion/logout
// ================================
router.post("/logout", validarSesion, (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// ================================
// 🔐 Recuperación de contraseña con código PIN
// ================================

// 1️⃣ Solicitar PIN de recuperación
router.post("/recuperar", async (req, res) => {
  const { correo } = req.body;
  if (!correo) return res.status(400).json({ ok: false, error: "Correo requerido" });

  try {
    const [usuarioRows] = await conexion.execute(
      "SELECT id_usuario FROM Usuarios WHERE correo = ?",
      [correo]
    );

    if (usuarioRows.length === 0) {
      return res.status(404).json({ ok: false, error: "Correo no encontrado" });
    }

    const usuario = usuarioRows[0];
    const codigo = generarCodigo6();
    const expira = new Date(Date.now() + 15 * 60 * 1000); // 15 minutos

    // Guardar en la tabla codigos_recuperacion
    await conexion.execute(
      `INSERT INTO codigos_recuperacion (email, codigo, expira_en, usuario_id) VALUES (?, ?, ?, ?)`,
      [correo, codigo, expira, usuario.id_usuario]
    );

    // Enviar correo
    await transporter.sendMail({
      from: `"InterSkills Soporte" <${process.env.EMAIL_USER}>`,
      to: correo,
      subject: "Código de recuperación de contraseña",
      text: `Tu código de recuperación es: ${codigo}\nExpira en 15 minutos.`,
    });

    res.json({ ok: true, message: "Código de recuperación enviado al correo" });
  } catch (error) {
    console.error("Error en /recuperar:", error);
    res.status(500).json({ ok: false, error: "Error interno al enviar el código" });
  }
});

// 2️⃣ Verificar PIN y cambiar contraseña
router.post("/restablecer", async (req, res) => {
  const { correo, codigo, nuevaContrasena } = req.body;
  if (!correo || !codigo || !nuevaContrasena)
    return res.status(400).json({ ok: false, error: "Datos incompletos" });

  try {
    const [rows] = await conexion.execute(
      `SELECT * FROM codigos_recuperacion
       WHERE email = ? AND codigo = ? AND usado = 0
       ORDER BY creado_en DESC LIMIT 1`,
      [correo, codigo]
    );

    if (rows.length === 0)
      return res.status(400).json({ ok: false, error: "Código incorrecto o ya usado" });

    const registro = rows[0];
    if (new Date() > new Date(registro.expira_en)) {
      return res.status(400).json({ ok: false, error: "El código ha expirado" });
    }

    const hash = await bcrypt.hash(nuevaContrasena, 10);

    // Actualizar contraseña del usuario
    await conexion.execute(
      `UPDATE Usuarios SET contrasena = ? WHERE id_usuario = ?`,
      [hash, registro.usuario_id]
    );

    // Marcar el código como usado
    await conexion.execute(
      `UPDATE codigos_recuperacion SET usado = 1 WHERE id_codigo = ?`,
      [registro.id_codigo]
    );

    res.json({ ok: true, message: "Contraseña restablecida correctamente" });
  } catch (error) {
    console.error("Error en /restablecer:", error);
    res.status(500).json({ ok: false, error: "Error interno del servidor" });
  }
});

module.exports = router;
