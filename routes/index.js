const express = require("express");
const router = express.Router();

// Importo el controlador
const index = require("../controllers/index");

// 1. Obtengo la pantalla de inicio (GET /)
router.get("/", index.dashboard);

module.exports = router;
