const express = require("express");
const router = express.Router();

// Importo el controlador
const reservas = require("../controllers/reservas");

// Importo la validación. El middleware y el esquema de validación de reservas
const { validar } = require("../middlewares");
const { reservaSchema } = require("../schemas");

// 1. Obtener el historial de todas las reserva (GET /reservas)
router.get("/", reservas.historialReservas);

// 2. Procesar nueva reserva (POST /reservas)
router.post("/", validar(reservaSchema), reservas.crearReserva);

// 3. Obtener UNA sola reserva para editar en React (GET /reservas/:id)
router.get("/:id", reservas.obtenerReservaParaEditar);

// 4. Procesar edición de reserva (PUT /reservas)
router.put("/:id", validar(reservaSchema), reservas.editarReserva);

// 5. Eliminar una reserva
router.delete("/:id", reservas.eliminarReserva);

module.exports = router;
