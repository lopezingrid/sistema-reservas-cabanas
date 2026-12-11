const express = require("express");
const router = express.Router();

// Importo el controlador
const api = require("../controllers/api");

// GET /api/cabanas
router.get("/cabanas", api.apiCabanas);

// GET /api/cabanasCalendario
router.get("/cabanasCalendario", api.apiCabanasCalendario);

// GET /api/reservasCalendario
router.get("/reservasCalendario", api.apiReservasCalendario);

// PUT api/reservas/:id/extender
router.put("/reservas/:id/extender", api.reactivarReserva);

// PUT /api/reservas/:id/ocultar
router.put("/reservas/:id/ocultar", api.ocultarReservaCalendario);

//

// Ruta oculta que el frontend llama para saber si mostrar el modal
router.post("/reservas/validar", api.validarSuperposicion);

//

module.exports = router;
