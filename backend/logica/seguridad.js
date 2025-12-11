// logica/seguridad.js
const conexion = require("../javascript/base_datos/conexion");


async function registrarAccesoSospechoso(id_usuario, req, descripcion) {
  try {
    const ip = req.ip || req.headers["x-forwarded-for"] || "desconocida";
    const userAgent = req.headers["user-agent"] || "desconocido";

    await conexion.execute(
      `INSERT INTO accesos_sospechosos (id_usuario, ip, user_agent, descripcion)
       VALUES (?, ?, ?, ?)`,
      [id_usuario, ip, userAgent, descripcion]
    );
  } catch (error) {
    console.error("Error registrando acceso sospechoso:", error);
  }
}

module.exports = { registrarAccesoSospechoso };
