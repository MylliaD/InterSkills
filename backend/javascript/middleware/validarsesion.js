// validarSesion.js
// Verifica que exista un usuario en la sesión antes de permitir el acceso

module.exports = function validarSesion(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.status(401).json({ ok: false, error: "No has iniciado sesión" });
};
