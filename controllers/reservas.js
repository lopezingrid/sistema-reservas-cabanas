const Reserva = require("../models/reserva");
const Cabana = require("../models/cabana");
const catchAsync = require("../utils/catchAsync");

// Extrae el ID en string limpio sin importar si cabana viene como string u objeto
const obtenerCabanaId = (cabanaInput) => {
  if (!cabanaInput) return null;
  if (typeof cabanaInput === "object") {
    return String(cabanaInput._id || cabanaInput.id);
  }
  return String(cabanaInput);
};

// Formatea a YYYY-MM-DD basándose en la hora de Argentina para evitar desfasajes
const aFormatoYYYYMMDD = (fechaInput) => {
  if (!fechaInput) return "";

  if (fechaInput instanceof Date) {
    if (isNaN(fechaInput.getTime())) return "";

    // Obliga a JS a leer el día en horario de Argentina, sin importar a qué hora
    // se guardó en la base de datos de Mongo.
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Argentina/Buenos_Aires",
    }).format(fechaInput);
  }

  const str = String(fechaInput).trim();

  if (str.includes("/")) {
    const partes = str.split("/");
    if (partes.length === 3) {
      const [d, m, y] = partes;
      return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
    }
  }

  return str.split("T")[0];
};

// TU IDEA: Transforma cualquier fecha en el horario real de hotelería
const parsearFechaHotel = (fechaInput, tipo) => {
  if (!fechaInput) return null;
  let isoDate = "";

  if (fechaInput instanceof Date && !isNaN(fechaInput.getTime())) {
    isoDate = fechaInput.toISOString().split("T")[0];
  } else {
    const str = String(fechaInput).trim();
    if (str.includes("/")) {
      const [d, m, y] = str.split("/");
      isoDate = `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
    } else {
      isoDate = str.substring(0, 10);
    }
  }

  // Asignamos Check-in a las 14:00 UTC y Check-out a las 10:00 UTC
  const hora = tipo === "checkin" ? "14:00:00.000Z" : "10:00:00.000Z";
  return new Date(`${isoDate}T${hora}`);
};

const formatArg = (dateObj) => {
  if (!dateObj) return "";
  const [y, m, d] = dateObj.toISOString().split("T")[0].split("-");
  return `${d}/${m}/${y}`;
};

module.exports.historialReservas = catchAsync(async (req, res) => {
  const { cabanaId } = req.query;
  const filtro = {};
  if (cabanaId) filtro.cabana = cabanaId;

  if (req.query.limit) {
    res.cookie("limiteReservas", req.query.limit, {
      maxAge: 1000 * 60 * 60 * 24 * 30,
      httpOnly: true,
    });
  }

  const limitePorPagina =
    parseInt(req.query.limit) || parseInt(req.cookies?.limiteReservas) || 10;
  const paginaActual = parseInt(req.query.page) || 1;
  const totalReservas = await Reserva.countDocuments(filtro);
  const paginasTotales = Math.ceil(totalReservas / limitePorPagina);

  const reservas = await Reserva.find(filtro)
    .populate("cabana", "nombre")
    .sort({ createdAt: -1 })
    .skip((paginaActual - 1) * limitePorPagina)
    .limit(limitePorPagina);

  res.json({ reservas, paginaActual, paginasTotales, limitePorPagina });
});

module.exports.crearReserva = catchAsync(async (req, res) => {
  const datosReserva = req.body.reserva;

  if (datosReserva.fechaLimitePago) {
    const strLimpio = String(datosReserva.fechaLimitePago).replace(
      /Z[-+].*$/,
      "Z",
    );
    datosReserva.fechaLimitePago = new Date(strLimpio);
  }

  const cabanaId = obtenerCabanaId(datosReserva.cabana);
  const newInStr = aFormatoYYYYMMDD(datosReserva.fechaCheckIn);
  const newOutStr = aFormatoYYYYMMDD(datosReserva.fechaCheckOut);

  // Traemos todas las reservas de esa cabaña
  const reservasExistentes = await Reserva.find({ cabana: cabanaId });

  // Evaluamos en JS para evitar problemas de tipos de Mongoose o mayúsculas en el estado
  const reservaSuperpuesta = reservasExistentes.find((r) => {
    if (r.estado && r.estado.toLowerCase() === "cancelado") return false;

    const existInStr = aFormatoYYYYMMDD(r.fechaCheckIn);
    const existOutStr = aFormatoYYYYMMDD(r.fechaCheckOut);

    return existInStr < newOutStr && existOutStr > newInStr;
  });

  if (reservaSuperpuesta) {
    return res.status(400).json({
      success: false,
      error: `¡Fechas no disponibles! Ya existe una reserva a nombre de ${reservaSuperpuesta.huespedNombre} desde el ${formatArg(reservaSuperpuesta.fechaCheckIn)} hasta el ${formatArg(reservaSuperpuesta.fechaCheckOut)}.`,
      conflicto: {
        huespedNombre: reservaSuperpuesta.huespedNombre,
        fechaIn: formatArg(reservaSuperpuesta.fechaCheckIn),
        fechaOut: formatArg(reservaSuperpuesta.fechaCheckOut),
      },
    });
  }

  datosReserva.cabana = cabanaId;
  datosReserva.fechaCheckIn = parsearFechaHotel(
    datosReserva.fechaCheckIn,
    "checkin",
  );
  datosReserva.fechaCheckOut = parsearFechaHotel(
    datosReserva.fechaCheckOut,
    "checkout",
  );

  const reservaNueva = new Reserva(datosReserva);
  await reservaNueva.save();

  io.emit("reservas-actualizadas");
  res.status(201).json({
    success: true,
    mensaje: "¡La reserva se creó con éxito!",
    reserva: reservaNueva,
  });
});

module.exports.obtenerReservaParaEditar = catchAsync(async (req, res) => {
  const { id } = req.params;
  const reserva = await Reserva.findById(id);
  if (!reserva)
    return res
      .status(404)
      .json({ error: "No se encontró la reserva solicitada." });
  res.json({ reserva });
});

module.exports.editarReserva = catchAsync(async (req, res) => {
  const { id } = req.params;
  const datosReserva = req.body.reserva;

  if (datosReserva.fechaLimitePago) {
    const strLimpio = String(datosReserva.fechaLimitePago).replace(
      /Z[-+].*$/,
      "Z",
    );
    datosReserva.fechaLimitePago = new Date(strLimpio);
  }

  const cabanaId = obtenerCabanaId(datosReserva.cabana);
  const newInStr = aFormatoYYYYMMDD(datosReserva.fechaCheckIn);
  const newOutStr = aFormatoYYYYMMDD(datosReserva.fechaCheckOut);

  const reservasExistentes = await Reserva.find({ cabana: cabanaId });

  const reservaSuperpuesta = reservasExistentes.find((r) => {
    // Excluir la misma reserva que estamos editando
    if (String(r._id) === String(id)) return false;
    if (r.estado && r.estado.toLowerCase() === "cancelado") return false;

    const existInStr = aFormatoYYYYMMDD(r.fechaCheckIn);
    const existOutStr = aFormatoYYYYMMDD(r.fechaCheckOut);

    return existInStr < newOutStr && existOutStr > newInStr;
  });

  if (reservaSuperpuesta) {
    return res.status(400).json({
      success: false,
      error: `¡Fechas no disponibles! Ya existe una reserva a nombre de ${reservaSuperpuesta.huespedNombre} desde el ${formatArg(reservaSuperpuesta.fechaCheckIn)} hasta el ${formatArg(reservaSuperpuesta.fechaCheckOut)}.`,
      conflicto: {
        huespedNombre: reservaSuperpuesta.huespedNombre,
        fechaIn: formatArg(reservaSuperpuesta.fechaCheckIn),
        fechaOut: formatArg(reservaSuperpuesta.fechaCheckOut),
      },
    });
  }

  datosReserva.cabana = cabanaId;
  datosReserva.fechaCheckIn = parsearFechaHotel(
    datosReserva.fechaCheckIn,
    "checkin",
  );
  datosReserva.fechaCheckOut = parsearFechaHotel(
    datosReserva.fechaCheckOut,
    "checkout",
  );

  await Reserva.findByIdAndUpdate(id, datosReserva);
  io.emit("reservas-actualizadas");
  res.json({ success: true, mensaje: "¡La reserva se editó con éxito!" });
});

module.exports.eliminarReserva = catchAsync(async (req, res) => {
  const { id } = req.params;
  await Reserva.findByIdAndDelete(id);
  io.emit("reservas-actualizadas");
  res.json({ success: true, mensaje: "¡La reserva se eliminó con éxito!" });
});
