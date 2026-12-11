const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reservaSchema = new Schema(
  {
    cabana: {
      type: Schema.Types.ObjectId,
      ref: "Cabana",
      required: true,
    },
    huespedNombre: {
      type: String,
      trim: true,
      required: true,
    },
    cantidadHuespedes: {
      type: Number,
      required: true,
    },
    distribucionCamas: {
      type: String,
      default: "No especificada",
    },
    fechaCheckIn: {
      type: Date,
      required: true,
    },
    fechaCheckOut: {
      type: Date,
      required: true,
    },
    estado: {
      type: String,
      enum: ["pago", "cancelado", "pendiente de pago"],
      default: "pendiente de pago",
    },
    limpiezaPrevia: {
      type: String,
      enum: ["pendiente", "limpio"],
    },
    notas: {
      type: String,
    },
    fechaLimitePago: {
      type: Date,
    },
    ocultoEnCalendario: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Reserva", reservaSchema);
