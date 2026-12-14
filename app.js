// Carga las variables del archivo .env si no estamos en entorno de producción
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

// Asegura la zona horaria (usa la del .env o por defecto Argentina)
process.env.TZ = process.env.TZ || "America/Argentina/Buenos_Aires";

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");
const ExpressError = require("./utils/ExpressError");
const Reserva = require("./models/reserva");
const cron = require("node-cron");
const http = require("http");
const { Server } = require("socket.io");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const bcrypt = require("bcrypt");
const Usuario = require("./models/usuario");
const cors = require("cors");

// Importo los archivos de rutas
const usuarioRoutes = require("./routes/usuario");
const indexRoutes = require("./routes/index");
const cabanasRoutes = require("./routes/cabanas");
const reservasRoutes = require("./routes/reservas");
const apiRoutes = require("./routes/api");

mongoose.set("strictQuery", true);

// Busca la URL de Render (DB_URL) o usa la local si estás programando en tu PC
const dbUrl = process.env.DB_URL || "mongodb://127.0.0.1:27017/tierrasurena";

mongoose
  .connect(dbUrl)
  .then(() => {
    console.log("Base de datos Mongo conectada.");
  })
  .catch((error) => {
    console.log("¡Uf! Hubo un error conectando a Mongo:", error);
  });

const app = express();

const esProduccion =
  process.env.NODE_ENV === "production" || Boolean(process.env.RENDER);

if (esProduccion) {
  app.set("trust proxy", 1);
}

// Configuración de orígenes permitidos para CORS y Socket.io
const origenesPermitidos = [
  "https://sistema-reservas-cabanas-rho.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
];
// 1. Configuración de CORS en Express
app.use(
  cors({
    origin: origenesPermitidos,
    credentials: true, // Permite el paso de cookies/sesiones
  }),
);

// 2. Creación del Servidor y Configuración de Socket.io con CORS
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: origenesPermitidos,
    credentials: true,
  },
});

// Hacemos io disponible en absolutamente todo el proyecto
global.io = io;
app.set("io", io);

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Esto lee las peticiones de fetch/React
app.use(methodOverride("_method"));
app.use(morgan("dev"));
app.use(cookieParser(process.env.COOKIE_SECRET || "secreto_tierras_surenas"));
app.use(express.static(path.join(__dirname, "public")));

// Middleware para solucionar el tema de los horarios globalmente
app.use((req, res, next) => {
  // Si entra un formulario con datos de una "reserva", lo interceptamos
  if (req.body && req.body.reserva) {
    const reserva = req.body.reserva;

    // Le pegamos el horario argentino como texto SOLO si no lo tiene ya
    if (reserva.fechaCheckIn && !reserva.fechaCheckIn.includes("T")) {
      reserva.fechaCheckIn += "T12:00:00-03:00";
    }
    if (reserva.fechaCheckOut && !reserva.fechaCheckOut.includes("T")) {
      reserva.fechaCheckOut += "T10:00:00-03:00";
    }

    // Ojo acá: hacemos lo mismo para el límite de pago
    if (
      reserva.fechaLimitePago &&
      !reserva.fechaLimitePago.includes("-03:00")
    ) {
      reserva.fechaLimitePago += "-03:00";
    }
  }
  // "Pasá nomás, ya te arreglé las fechas"
  next();
});

// Helper global para fechas
app.locals.formatearFecha = function (fecha) {
  if (!fecha) return "";
  return fecha.toLocaleDateString("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
  });
};

// Conexión básica de sockets
io.on("connection", (socket) => {
  console.log("Un usuario se conectó al calendario en tiempo real.");
});

// Motor de autenticación (login / registro)
app.use(
  session({
    secret: process.env.COOKIE_SECRET || "secreto_tierras_surenas",
    resave: false,
    saveUninitialized: false,
    proxy: esProduccion,
    cookie: {
      httpOnly: true,
      secure: esProduccion,
      sameSite: esProduccion ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
);

// Middleware global para pasar datos a las peticiones
app.use(async (req, res, next) => {
  if (req.session.usuario_id) {
    res.locals.usuarioActual = await Usuario.findById(req.session.usuario_id);
  } else {
    res.locals.usuarioActual = null;
  }
  next();
});

const requiereLogin = (req, res, next) => {
  if (!req.session.usuario_id) {
    return res.status(401).json({ error: "No autorizado. Inicie sesión." });
  }
  next();
};

// RUTAS DE LA API Y BACKEND
app.use("/usuario", usuarioRoutes);
app.use("/cabanas", cabanasRoutes);
app.use("/reservas", reservasRoutes);
app.use("/api", apiRoutes);
app.use("/api/dashboard", indexRoutes);

// Cron Job para auto-cancelación de reservas vencidas
cron.schedule("* * * * *", async () => {
  try {
    const ahora = new Date();
    const resultado = await Reserva.updateMany(
      {
        estado: "pendiente de pago",
        fechaLimitePago: {
          $exists: true,
          $ne: null,
          $lte: ahora,
        },
      },
      {
        $set: {
          estado: "cancelado",
        },
      },
    );

    if (resultado.modifiedCount > 0) {
      console.log(
        `[AUTO-CANCELACIÓN] Se cancelaron ${resultado.modifiedCount} reservas que expiraron.`,
      );
      io.emit("reservas-actualizadas");
    }
  } catch (error) {
    console.error("Error al ejecutar el cron de auto-cancelación:", error);
  }
});

// ==========================================
// 1. CONEXIÓN CON REACT (Integración Frontend - Backend)
// ==========================================
// Servir los archivos estáticos de React compilados (dist)
app.use(express.static(path.join(__dirname, "frontend", "dist")));

// CATCH-ALL: Cualquier ruta GET que no haya entrado a las rutas de la API de arriba,
// se la mandamos a React Router a través de index.html (Sintaxis Express 5)
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

// ==========================================
// 2. MANEJO DE ERRORES (Peticiones POST/PUT/DELETE no encontradas)
// ==========================================
app.all("/{*path}", (req, res, next) => {
  next(new ExpressError("Página o recurso no encontrado", 404));
});

app.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = "Algo salió mal en el servidor";
  res.status(statusCode).json({ error: err.message });
});

// ==========================================
// 3. INICIO DEL SERVIDOR
// ==========================================
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
