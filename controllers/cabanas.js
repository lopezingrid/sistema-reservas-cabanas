const Cabana = require("../models/cabana");
const Reserva = require("../models/reserva");
const catchAsync = require("../utils/catchAsync");

// 1. Mostrar todas las cabañas
module.exports.index = catchAsync(async (req, res) => {
  const cabanas = await Cabana.find().sort({ nombre: 1 });

  res.json(cabanas);
});

// 2. Procesar el guardado de la cabaña nueva (para que React pueda traer los datos al editar)
module.exports.crearCabana = catchAsync(async (req, res) => {
  req.body.cabana.disponibleParaAlquilar =
    !!req.body.cabana.disponibleParaAlquilar;
  const cabanaNueva = new Cabana(req.body.cabana);
  await cabanaNueva.save();

  res.status(201).json({
    success: true,
    mensaje: "¡La cabaña se creó con éxito!",
    cabana: cabanaNueva,
  });
});

// 3. Obtener UNA sola cabaña (REEMPLAZA A mostrarFormEditCabana)
// React lo usará para rellenar los inputs a la hora de editar
module.exports.obtenerCabana = catchAsync(async (req, res) => {
  const { id } = req.params;
  const cabana = await Cabana.findById(id);

  // Si no existe la cabaña, mostramos error y redirigimos
  if (!cabana) {
    return res
      .status(404)
      .json({ error: "No se encontró la cabaña solicitada." });
  }
  res.json({ cabana });
});

// 4. Procesar el editado de la cabaña
module.exports.editarCabana = catchAsync(async (req, res) => {
  req.body.cabana.disponibleParaAlquilar =
    !!req.body.cabana.disponibleParaAlquilar;
  const { id } = req.params;
  const cabanaEditada = await Cabana.findByIdAndUpdate(id, req.body.cabana, {
    new: true,
  });

  res.json({
    success: true,
    mensaje: "¡La cabaña se editó con éxito!",
    cabana: cabanaEditada,
  });
});

// 5. Eliminar una cabaña
module.exports.eliminarCabana = catchAsync(async (req, res) => {
  const { id } = req.params;

  // Borro las reservas asociadas a la cabaña
  await Reserva.deleteMany({ cabana: id });

  // Borro la cabaña
  await Cabana.findByIdAndDelete(id);

  res.json({
    success: true,
    mensaje: "¡La cabaña se eliminó con éxito!",
  });
});

// 6. Mostrar el historial de reservas de una cabaña
module.exports.historialReservasDeCabana = catchAsync(async (req, res) => {
  const { id } = req.params;

  // 1. Busco la cabaña seleccionada
  const cabana = await Cabana.findById(id);

  if (!cabana) {
    return res.status(404).json({ error: "Cabaña no encontrada" });
  }

  // 2. Filtro la cantidad de reservas por pagina, y solo busco las necesarias.
  const paginaActual = parseInt(req.query.page) || 1;
  const limitePorPagina = parseInt(req.query.limit) || 10;
  const totalReservas = await Reserva.countDocuments({ cabana: id });
  const paginasTotales = Math.ceil(totalReservas / limitePorPagina);
  const reservas = await Reserva.find({ cabana: id })
    .populate("cabana", "nombre")
    .sort({
      fechaCheckIn: -1,
    })
    .skip((paginaActual - 1) * limitePorPagina)
    .limit(limitePorPagina);

  // Enviamos todos los datos juntos en JSON
  res.json({
    cabana,
    reservas,
    paginaActual,
    paginasTotales,
    limitePorPagina,
  });
});
