// conexion.js
// Archivo que maneja la conexión con MySQL

// Importamos mysql2/promise para usar async/await
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

// Cargamos las variables del archivo .env
dotenv.config();

// Creamos un "pool" para manejar varias conexiones sin que se cierre
const conexion = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Probamos la conexión al arrancar el servidor
conexion
  .getConnection()
  .then((conn) => {
    console.log("✅ Conexión a la base de datos exitosa");
    conn.release(); // liberamos la conexión
  })
  .catch((err) => {
    console.error("❌ Error al conectar con la base de datos:", err.message);
  });

// Exportamos la conexión para usarla en las rutas
module.exports = conexion;
