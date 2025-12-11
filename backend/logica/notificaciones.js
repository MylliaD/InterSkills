// logica/notificaciones.js
const conexion = require("../javascript/base_datos/conexion");


/**
 * Crear una notificación interna
 * 
 * @param {number} id_usuario  ID del usuario al que va dirigida
 * @param {string} mensaje     Texto de la notificación
 * @param {string} tipo        Tipo (info, seguridad, oferta, etc.)
 * @param {string|null} enlace Enlace opcional (ej: /perfil, /ofertas)
 */
async function crearNotificacion(id_usuario, mensaje, tipo = "info", enlace = null) {
  try {
    await conexion.execute(
      `INSERT INTO notificaciones (id_usuario, tipo, mensaje, enlace, leido, fecha)
       VALUES (?, ?, ?, ?, 0, NOW())`,
      [id_usuario, tipo, mensaje, enlace]
    );
  } catch (error) {
    console.error("Error creando notificación:", error);
  }
}

module.exports = { crearNotificacion };
