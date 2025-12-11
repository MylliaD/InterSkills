// logica/correo.js
const conexion = require("../javascript/base_datos/conexion");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function enviarCorreoIntentoSospechoso(correo, ip) {
  const asunto = "⚠ Intento sospechoso de acceso a tu cuenta";
  const cuerpo = `
Hola,

Detectamos varios intentos fallidos de inicio de sesión en tu cuenta.

📍 IP detectada: ${ip}
📅 Fecha: ${new Date().toLocaleString()}

Si no fuiste tú, te recomendamos cambiar tu contraseña lo antes posible.
  `;

  try {
    await transporter.sendMail({
      from: '"Seguridad InterSkill" <tu-correo@dominio.com>',
      to: correo,
      subject: asunto,
      text: cuerpo,
    });
  } catch (error) {
    console.error("Error enviando correo:", error);
  }
}

module.exports = { enviarCorreoIntentoSospechoso };
