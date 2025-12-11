// servidor.js
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);
const dotenv = require("dotenv");
const path = require("path");
const multer = require("multer");
const fs = require("fs");
const https = require("https");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// =========================
// 🔥 PARSE JSON
// =========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =========================
// 🌐 CORS
// =========================
app.use(
  cors({
    origin: [
      "http://localhost:5500",
      "http://127.0.0.1:5500",
      "http://localhost:5501",
      "http://127.0.0.1:5501",
      "http://localhost:3000"
    ],
    credentials: true,
    allowedHeaders: ["Content-Type"],
  })
);

// =========================
// 🔐 SESIONES (FUNCIONANDO PARA HTTPS)
// =========================
const sessionStore = new MySQLStore({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      secure: true, // ✔️ Ahora SÍ seguro porque estamos usando HTTPS
      sameSite: "none", // ✔️ Necesario para permitir cookies cross-origin
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// =========================
// 📁 ARCHIVOS PÚBLICOS
// =========================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Rutas alternativas para compatibilidad
app.use("/HTML", express.static(path.join(__dirname, "..", "frontend", "HTML")));
app.use("/CSS", express.static(path.join(__dirname, "..", "frontend", "CSS")));
app.use("/JAVASCRIPT", express.static(path.join(__dirname, "..", "frontend", "JAVASCRIPT")));
app.use("/imagenes", express.static(path.join(__dirname, "..", "frontend", "imagenes")));

// =========================
// 📁 MULTER
// =========================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}`);
  },
});
const upload = multer({ storage });

// =========================
// 🔌 BASE DE DATOS
// =========================
const conexion = require("./javascript/base_datos/conexion");

// =========================
// 🛣 RUTAS
// =========================
app.use("/api/autenticacion", require("./javascript/rutas/autenticar"));
app.use("/api/ofertas_privadas", require("./javascript/rutas/ofertas_privadas"));
app.use("/api/ofertas_publicas", require("./javascript/rutas/ofertas_publicas"));
app.use("/api/habilidades", require("./javascript/rutas/habilidades"));
app.use("/api/calificaciones", require("./javascript/rutas/calificaciones"));
app.use("/api/notificaciones", require("./javascript/rutas/notificaciones"));
app.use("/api/usuario", require("./javascript/rutas/usuario"));
app.use("/api/categorias", require("./javascript/rutas/categorias"));
app.use("/api/usuario-habilidades", require("./javascript/rutas/usuario_habilidades"));
app.use("/api/experiencia", require("./javascript/rutas/experiencia"));
app.use("/api/redes", require("./javascript/rutas/redes"));
app.use("/api/categoria_habilidad", require("./javascript/rutas/categoria_habilidad"));
app.use("/api/buscar", require("./javascript/rutas/busqueda_global"));
app.use("/api/contacto", require("./javascript/rutas/contacto"));
app.use("/api/auth", require("./javascript/rutas/auth"));


// ==========================
// 🧭 ROOT
// ==========================
app.get("/", (req, res) => {
  res.send("✅ Servidor InterSkills funcionando correctamente en HTTPS");
});

// ==========================
// 🔐 RUTAS DE TEST
// ==========================
app.get("/test/set", (req, res) => {
  req.session.prueba = "hola-sesion";
  console.log("Set session:", req.session);
  res.json({ ok: true, msg: "Sesión creada", session: req.session });
});

app.get("/test/get", (req, res) => {
  console.log("Get session:", req.session);
  res.json({ ok: true, session: req.session });
});

// ==========================
// 🚀 INICIAR SERVIDOR HTTPS
// ==========================
const httpsOptions = {
  key: fs.readFileSync(path.join(__dirname, "ssl", "key.pem")),
  cert: fs.readFileSync(path.join(__dirname, "ssl", "cert.pem")),
};

https.createServer(httpsOptions, app).listen(PORT, () => {
  console.log(`🔥 Servidor HTTPS corriendo en https://localhost:${PORT}`);
});
