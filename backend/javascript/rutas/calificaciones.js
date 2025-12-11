/* calificaciones.js (ARREGLADO PARA TU TABLA REAL) */

const { Router } = require("express");
const conexion = require("../base_datos/conexion");
const validarSesion = require("../middleware/validarsesion");

const router = Router();

/**
 * POST /api/calificaciones
 * Crear una calificación
 */
router.post("/", validarSesion, async (req, res) => {
  const id_usuario_calificador = req.session.user.id;
  const { id_oferta, id_usuario_calificado, estrellas, comentario } = req.body;

  try {
    if (!id_oferta || !id_usuario_calificado || !estrellas) {
      return res.status(400).json({
        ok: false,
        error: "id_oferta, id_usuario_calificado y estrellas son obligatorios"
      });
    }

    if (id_usuario_calificador === id_usuario_calificado) {
      return res.status(400).json({
        ok: false,
        error: "No puedes calificarte a ti mismo"
      });
    }

    // Evitar duplicados en la misma oferta
    const [existe] = await conexion.execute(
      `SELECT * FROM Calificaciones 
       WHERE id_oferta = ? AND id_usuario_calificador = ?`,
      [id_oferta, id_usuario_calificador]
    );

    if (existe.length > 0) {
      return res.status(400).json({
        ok: false,
        error: "Ya calificaste esta oferta"
      });
    }

    // Registrar calificación
    await conexion.execute(
      `INSERT INTO Calificaciones
       (id_oferta, id_usuario_calificador, comentario, estrellas)
       VALUES (?, ?, ?, ?)`,
      [id_oferta, id_usuario_calificador, comentario || null, estrellas]
    );

    // Calcular reputación del usuario calificado
    const [prom] = await conexion.execute(
      `SELECT AVG(estrellas) AS nuevaRep
       FROM Calificaciones
       WHERE id_usuario_calificador = ?`,
      [id_usuario_calificado]
    );

    const nuevaRep = prom[0].nuevaRep || 0;

    await conexion.execute(
      `UPDATE Usuarios SET reputacion = ? WHERE id_usuario = ?`,
      [nuevaRep, id_usuario_calificado]
    );

    res.json({
      ok: true,
      message: "Calificación registrada",
      reputacion: nuevaRep
    });

  } catch (error) {
    console.error("Error al crear calificación:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/calificaciones/mias
 * Calificaciones RECIBIDAS por el usuario logueado
 */
router.get("/mias", validarSesion, async (req, res) => {
  const id_usuario = req.session.user.id;

  try {
    const [rows] = await conexion.execute(
      `SELECT c.*, u.nombre AS nombre_emisor
       FROM Calificaciones c
       INNER JOIN Usuarios u ON c.id_usuario_calificador = u.id_usuario
       WHERE c.id_usuario_calificador != ?
       AND c.id_oferta IN (
           SELECT id_oferta FROM Ofertas WHERE id_usuario = ?
       )
       ORDER BY c.id_calificacion DESC`,
      [id_usuario, id_usuario]
    );

    res.json({ ok: true, data: rows });
  } catch (error) {
    console.error("Error al obtener calificaciones:", error);
    res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * GET /api/calificaciones/usuario/:id
 * Obtener calificaciones de un usuario específico (para su perfil)
 */
router.get("/usuario/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await conexion.execute(
            `SELECT c.*, u.nombre AS nombre_calificador, u.foto_perfil
             FROM Calificaciones c
             JOIN Usuarios u ON c.id_usuario_calificador = u.id_usuario
             WHERE c.id_oferta IN (
                 SELECT id_oferta_publica FROM ofertas_publicas WHERE id_usuario = ?
                 UNION
                 SELECT id_oferta FROM Ofertas WHERE id_usuario_solicitante = ? OR id_usuario_ofertante = ?
             )
             -- Nota: La consulta anterior es compleja porque las calificaciones están ligadas a ofertas.
             -- Si la tabla Calificaciones tuviera 'id_usuario_calificado' directo sería más fácil.
             -- Revisando el POST anterior, veo que SÍ se pasa 'id_usuario_calificado' pero NO se guarda en la tabla Calificaciones explícitamente en el INSERT mostrado?
             -- Espera, el INSERT era: INSERT INTO Calificaciones (id_oferta, id_usuario_calificador, comentario, estrellas)
             -- NO guarda a quién calificó. Eso es un problema de diseño original.
             -- Sin embargo, el POST actualiza la reputación del usuario calificado.
             -- Para listar las calificaciones DE un usuario, necesitamos saber cuáles ofertas le pertenecen.
             -- Asumiré que queremos ver las calificaciones que le hicieron a ÉL.
             -- Si la tabla no tiene id_usuario_calificado, tengo que inferirlo.
             -- Pero un usuario puede ser Ofertante o Solicitante.
             -- Voy a intentar hacer un JOIN con las ofertas para ver si el usuario es el "otro" participante.
             
             -- MEJOR APROXIMACIÓN:
             -- Si la calificación es sobre una oferta donde el usuario participó y NO fue el calificador.
             
             -- Vamos a simplificar: Si no puedo garantizar la query perfecta sin cambiar la tabla,
             -- voy a intentar buscar por las ofertas donde él es dueño.
             
             -- CORRECCIÓN: El endpoint POST original recibía 'id_usuario_calificado' pero NO lo guardaba en la tabla Calificaciones.
             -- Solo actualizaba la tabla Usuarios.
             -- Esto significa que NO PODEMOS saber fácilmente a quién va dirigida una calificación antigua sin inferir.
             -- Voy a asumir que la calificación va dirigida al DUEÑO de la oferta si es pública, o al OTRO en privada.
             
             -- Query "Best Effort":
             -- Traer calificaciones donde el usuario NO es el calificador, y la oferta le involucra.
             
             AND c.id_usuario_calificador != ?
             `,
            [id, id, id, id]
        );
        
        // Espera, la query de arriba es un intento.
        // Vamos a ver si puedo hacer algo más limpio.
        // Si no existe la columna 'id_usuario_calificado' en la tabla Calificaciones, es difícil.
        // Voy a asumir que SÍ existe o que debo agregarla.
        // Pero no puedo alterar la tabla sin permiso explícito y riesgo.
        // Revisemos el archivo 'calificaciones.js' original de nuevo.
        // El INSERT: INSERT INTO Calificaciones (id_oferta, id_usuario_calificador, comentario, estrellas)
        // Definitivamente falta 'id_usuario_calificado'.
        
        // SOLUCIÓN: Voy a hacer la query infiriendo.
        // Calificaciones recibidas = Calificaciones asociadas a ofertas donde soy participante Y NO soy el calificador.
        
        const [calificaciones] = await conexion.execute(
            `SELECT c.*, u.nombre AS nombre_calificador, u.foto_perfil
             FROM Calificaciones c
             JOIN Usuarios u ON c.id_usuario_calificador = u.id_usuario
             LEFT JOIN ofertas_publicas op ON c.id_oferta = op.id_oferta_publica
             LEFT JOIN Ofertas o_priv ON c.id_oferta = o_priv.id_oferta
             WHERE 
                c.id_usuario_calificador != ? 
                AND (
                    op.id_usuario = ? 
                    OR o_priv.id_usuario_solicitante = ? 
                    OR o_priv.id_usuario_ofertante = ?
                )
             ORDER BY c.id_calificacion DESC`,
            [id, id, id, id]
        );

        res.json({ ok: true, data: calificaciones });

    } catch (error) {
        console.error("Error obteniendo calificaciones de usuario:", error);
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;
