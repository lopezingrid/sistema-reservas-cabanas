const Cabana = require("../models/cabana");
const Reserva = require("../models/reserva");
const catchAsync = require("../utils/catchAsync");

// 1. Acceder a la página de inicio: dashboard
module.exports.dashboard = catchAsync(async (req, res) => {
  // Ajuste de zona horaria para Argentina (UTC-3) en servidores en la nube
  const ahora = new Date();
  const offsetArgMs = 3 * 60 * 60 * 1000; // 3 horas en milisegundos
  const fechaArg = new Date(ahora.getTime() - offsetArgMs);

  const inicioHoy = new Date(fechaArg);
  inicioHoy.setUTCHours(0, 0, 0, 0);

  const finHoy = new Date(fechaArg);
  finHoy.setUTCHours(23, 59, 59, 999);

  //
  const alojadosHoy = await Reserva.find({
    fechaCheckIn: { $lte: finHoy }, // Llegaron en cualquier momento ANTES de que termine hoy.
    fechaCheckOut: { $gte: inicioHoy }, // Se van en cualquier momento DESPUÉS de que empezó hoy.
    estado: { $ne: "cancelado" },
  })
    .populate("cabana")
    .sort({ fechaCheckIn: 1 });
  //
  const checkInsHoy = await Reserva.find({
    fechaCheckIn: { $gte: inicioHoy, $lte: finHoy },
    estado: { $ne: "cancelado" },
  })
    .populate("cabana")
    .sort({ fechaCheckIn: 1 });

  const checkOutsHoy = await Reserva.find({
    fechaCheckOut: { $gte: inicioHoy, $lte: finHoy },
    estado: { $ne: "cancelado" },
  })
    .populate("cabana")
    .sort({ fechaCheckIn: 1 });

  //
  const inicioManana = new Date(inicioHoy);
  inicioManana.setDate(inicioManana.getDate() + 1);

  const finManana = new Date(finHoy);
  finManana.setDate(finManana.getDate() + 1);

  const limitePasadoTresDias = new Date(inicioHoy);
  limitePasadoTresDias.setDate(limitePasadoTresDias.getDate() - 3);

  const finSieteDias = new Date(finHoy);
  finSieteDias.setDate(finSieteDias.getDate() + 7);

  // Recuadro de las reservas con limpieza pendiente
  const reservasParaLimpiar = await Reserva.find({
    // Reservas cuyo check-in sea HOY (o próximos días)
    // fechaCheckIn: { $gte: inicioHoy },
    fechaCheckOut: { $gte: finHoy },
    limpiezaPrevia: "pendiente",
    estado: { $ne: "cancelado" },
  })
    .populate("cabana")
    .sort({ fechaCheckIn: 1 });

  // Recuadro de las reservas cuyo plazo de pago vence hoy
  const pagosVencenHoy = await Reserva.find({
    estado: "pendiente de pago",
    fechaLimitePago: { $gte: limitePasadoTresDias, $lte: finSieteDias },
  })
    .populate("cabana")
    .sort({ fechaLimitePago: 1 });

  // Consultas para las métricas superiores
  const totalCabanas = await Cabana.countDocuments();

  const reservasActivasHoy = await Reserva.find({
    fechaCheckIn: { $lte: finHoy },
    fechaCheckOut: { $gt: inicioHoy },
    estado: { $ne: "cancelado" },
  }).populate("cabana");

  // La cantidad de cabañas ocupadas es igual a la cantidad de reservas activas
  const cabanasOcupadas = reservasActivasHoy.length;

  // Sumamos todos los huéspedes de esas reservas activas usando "reduce"
  const totalHuespedesHoy = reservasActivasHoy.reduce((total, reserva) => {
    return total + (reserva.cantidadHuespedes || 0);
  }, 0);

  // C) Vistazo a mañana: Cuántos entran y cuántos salen
  const ingresosManana = await Reserva.countDocuments({
    fechaCheckIn: { $gte: inicioManana, $lte: finManana },
    estado: { $ne: "cancelado" },
  });

  const salidasManana = await Reserva.countDocuments({
    fechaCheckOut: { $gte: inicioManana, $lte: finManana },
    estado: { $ne: "cancelado" },
  });

  // Para el vistazo a mañana: CHECK-INS Y CHECK-OUTS de mañana
  const checkInsManana = await Reserva.find({
    fechaCheckIn: { $gte: inicioManana, $lte: finManana },
    estado: { $ne: "cancelado" },
  }).populate("cabana");

  const checkOutsManana = await Reserva.find({
    fechaCheckOut: { $gte: inicioManana, $lte: finManana },
    estado: { $ne: "cancelado" },
  }).populate("cabana");

  // ==========================================
  // 4. MANDAR TODO AL EJS
  // ==========================================
  res.json({
    checkInsHoy,
    checkOutsHoy,
    reservasParaLimpiar,
    pagosVencenHoy,

    totalCabanas,
    cabanasOcupadas,
    totalHuespedesHoy,
    ingresosManana,
    salidasManana,

    checkInsManana,
    checkOutsManana,

    alojadosHoy,
  });
});

// 2. Acceder a la página del calendario
// module.exports.calendario = catchAsync(async (req, res) => {
//   const cabanas = await Cabana.find({});
//   res.render("calendario", { cabanas });
// });
