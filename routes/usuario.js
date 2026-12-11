const express = require("express");
const router = express.Router();

// Importamos el controlador
const usuario = require("../controllers/usuario");

// Importamos la validación. El middleware y el esquema de validación de cabañas
const { validar } = require("../middlewares");
const { usuarioSchema } = require("../schemas");

// React la usa para preguntar si hay una sesión activa
router.get("/check", usuario.verificarSesion);

// Rutas API (reciben datos en JSON y devuelven JSON)
router.post("/register", validar(usuarioSchema), usuario.crearUsuario);
router.post("/login", validar(usuarioSchema), usuario.iniciarSesion);
router.post("/logout", usuario.cerrarSesion);

module.exports = router;
