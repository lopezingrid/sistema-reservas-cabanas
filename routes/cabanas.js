const express = require("express");
const router = express.Router();

// Importamos el controlador
const cabanas = require("../controllers/cabanas");

// Importamos la validación. El middleware y el esquema de validación de cabañas
const { validar } = require("../middlewares");
const { cabanaSchema } = require("../schemas");

// 1. Obtener todas las cabañas (GET /cabanas)
router.get("/", cabanas.index);

// 2. Procesar creación de cabaña (POST /cabanas)
router.post("/", cabanas.crearCabana);

// 3. Obtener UNA sola cabaña para editar en React (GET /cabanas/:id)
// (Acá sacamos el /edit y la validación, ya que solo estamos pidiendo datos)
router.get("/:id", cabanas.obtenerCabana);

// 4. Procesar edición de una cabaña (PUT /cabanas/:id)
router.put("/:id", validar(cabanaSchema), cabanas.editarCabana);

// 5. Eliminar una cabaña (DELETE /cabanas/:id)
router.delete("/:id", cabanas.eliminarCabana);

// 6. Mostrar el historial de reservas de una cabaña
router.get("/:id/show", cabanas.historialReservasDeCabana);

module.exports = router;
