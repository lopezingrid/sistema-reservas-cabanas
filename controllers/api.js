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

// --- FUNCIONES AUXILIARES DE FECHAS (Horario Hotelero & Calendario) ---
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

  const hora = tipo === "checkin" ? "14:00:00.000Z" : "10:00:00.000Z";
  return new Date(`${isoDate}T${hora}`);
};

const formatISO = (fecha) => {
  if (!fecha) return "";
  const dObj = fecha instanceof Date ? fecha : new Date(fecha);
  return dObj.toISOString().split("T")[0];
};

const obtenerEndCalendario = (fecha) => {
  if (!fecha) return null;
  const dObj = fecha instanceof Date ? fecha : new Date(fecha);
  const [y, m, d] = dObj.toISOString().split("T")[0].split("-").map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  return next.toISOString().split("T")[0];
};

const formatArg = (dateObj) => {
  if (!dateObj) return "";
  const dObj = dateObj instanceof Date ? dateObj : new Date(dateObj);
  const [y, m, d] = dObj.toISOString().split("T")[0].split("-");
  return `${d}/${m}/${y}`;
};

// 1. API Para el calendario con datos JSON
module.exports.apiReservasCalendario = catchAsync(async (req, res) => {
  // Si quiero filtrar por cabaña, busco la ID en el query
  const { cabanaId } = req.query;

  let filtro = { ocultoEnCalendario: { $ne: true } };

  // let filtro = {};

  if (cabanaId) {
    filtro.cabana = cabanaId;
    // Ya que en reservaSchema tengo la prop 'cabana : {Schema.Types.ObjectId}'
    // Al hacer Reserva.find({ cabana: "12345" }), le estamos diciendo: "Revisá todas las reservas que existen, y traeme todas las que en su propiedad cabana tengan guardado este ID 12345". Esto nos devuelve un Array con las 3, 5 o 10 reservas que tenga esa cabaña para que FullCalendar las dibuje.
  }

  // Busco todas las reservas cuya propiedad CABANA (la cual es un ID) sea la que está en el filtro
  // Traigo las reservas de X cabaña
  const reservas = await Reserva.find(filtro).populate("cabana");

  // Mapeamos nuestros datos al formato exacto que pide FullCalendar
  const eventosCalendario = reservas.map((reserva) => {
    // Elegimos un color segun el estado de pago
    let colorEvento = "#0d6efd"; // Azul por defecto
    if (reserva.estado == "pago") colorEvento = "#198754"; // Verde
    if (reserva.estado == "pendiente de pago") colorEvento = "#fd7e14"; // Naranja
    if (reserva.estado == "cancelado") colorEvento = "#dc3545"; // Roja

    // PARCHE DE SEGURIDAD: Evita que el código explote si la cabaña fue eliminada de la DB
    const idCabana = reserva.cabana ? reserva.cabana._id : null;
    const nombreCabana = reserva.cabana
      ? reserva.cabana.nombre
      : "Cabaña Eliminada";

    return {
      id: reserva._id,
      cabanaId: idCabana,
      resourceId: idCabana, // Este es para el calendario global
      title: `${reserva.huespedNombre} (${nombreCabana})`,
      start: formatISO(reserva.fechaCheckIn),
      end: obtenerEndCalendario(reserva.fechaCheckOut),
      color: colorEvento,
      allDay: true,

      extendedProps: {
        fechaCheckIn: formatArg(reserva.fechaCheckIn),
        fechaCheckOut: formatArg(reserva.fechaCheckOut),
        huespedNombre: reserva.huespedNombre,
        cabanaNombre: nombreCabana,
        estado: reserva.estado,
        cantidadHuespedes: reserva.cantidadHuespedes || 1,
        distribucionCamas: reserva.distribucionCamas,
        telefono: reserva.huespedTelefono || "No especificado",
        notas: reserva.notas || "Sin observaciones particulares.",
        fechaLimitePago: reserva.fechaLimitePago,
        limpiezaPrevia: reserva.limpiezaPrevia,
      },
    };
  });
  res.json(eventosCalendario);
});

// 2. Reactivar reserva cancelada y darle +24hs
module.exports.reactivarReserva = catchAsync(async (req, res) => {
  const { id } = req.params;
  const nuevaFechaLimite = new Date();
  nuevaFechaLimite.setHours(nuevaFechaLimite.getHours() + 24);

  await Reserva.findByIdAndUpdate(id, {
    estado: "pendiente de pago",
    fechaLimitePago: nuevaFechaLimite,
    ocultoEnCalendario: false,
  });

  // 👇 NUEVO: Avisamos en tiempo real para que cambie el color del evento al instante
  const socket = typeof io !== "undefined" ? io : req.app?.get("io");
  if (socket) socket.emit("reservas-actualizadas");

  res.json({ success: true });
});

// 3. Sacar del calendario una reserva
module.exports.ocultarReservaCalendario = catchAsync(async (req, res) => {
  const { id } = req.params;

  await Reserva.findByIdAndUpdate(id, {
    ocultoEnCalendario: true,
  });

  // 👇 AGREGAR ESTA LÍNEA PARA QUE ACTUALICE AL OCULTAR 👇
  const socket = typeof io !== "undefined" ? io : req.app?.get("io");
  if (socket) socket.emit("reservas-actualizadas");

  res.json({ success: true });
});

// 4. API para obtener las Cabañas (Recursos del calendario)
module.exports.apiCabanasCalendario = catchAsync(async (req, res) => {
  // 1. Buscamos TODAS las cabañas en la base de datos
  const cabanasDB = await Cabana.find({});

  // 2. Mapeamos nuestros datos al formato exacto que pide FullCalendar
  const recursosCalendario = cabanasDB.map((cabana) => {
    return {
      id: cabana._id, // FullCalendar exige que el identificador se llame 'id'
      title: cabana.nombre, // FullCalendar exige que el texto a mostrar se llame 'title'

      // Opcional: Si tu cabaña tiene un color específico o más info, lo pasás acá
      // eventColor: cabana.color,
    };
  });

  // 3. Enviamos el array al frontend
  res.json(recursosCalendario);
});

// 5. API para obtener todas las cabañas para index cabañas
module.exports.apiCabanas = catchAsync(async (req, res) => {
  const cabanasDB = await Cabana.find({});
  res.json(cabanasDB);
});

// 6. Validar superposición
module.exports.validarSuperposicion = catchAsync(async (req, res) => {
  const { cabana, fechaCheckIn, fechaCheckOut } = req.body.reserva || {};
  const { reservaId } = req.body || {};

  if (!cabana || !fechaCheckIn || !fechaCheckOut) {
    return res.json({ superposicion: null });
  }

  // 👇 Esto faltaba: extraer el ID string limpio[cite: 6]
  const cabanaId = obtenerCabanaId(cabana);

  // Normalizamos las fechas que llegan del frontend[cite: 6]
  const newInStr = aFormatoYYYYMMDD(fechaCheckIn);
  const newOutStr = aFormatoYYYYMMDD(fechaCheckOut);

  // Buscamos usando el ID limpio[cite: 6]
  const query = { cabana: cabanaId, estado: { $ne: "cancelado" } };
  if (reservaId) query._id = { $ne: reservaId };

  const reservasCabana = await Reserva.find(query).populate("cabana", "nombre");

  // Comparación estricta de cadenas YYYY-MM-DD[cite: 6]
  const superposicion = reservasCabana.find((r) => {
    const existInStr = aFormatoYYYYMMDD(r.fechaCheckIn);
    const existOutStr = aFormatoYYYYMMDD(r.fechaCheckOut);
    return existInStr < newOutStr && existOutStr > newInStr;
  });

  if (superposicion) {
    return res.json({
      superposicion: {
        // 👇 Normalizamos a huespedNombre, fechaIn y fechaOut para el modal
        huespedNombre: superposicion.huespedNombre,
        cabana: superposicion.cabana ? superposicion.cabana.nombre : "Cabaña",
        fechaIn: formatArg(superposicion.fechaCheckIn),
        fechaOut: formatArg(superposicion.fechaCheckOut),
      },
    });
  }

  res.json({ superposicion: null });
});
