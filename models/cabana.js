const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const cabanaSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    capacidad: {
      type: Number,
      required: true,
    },
    disponibleParaAlquilar: {
      type: Boolean,
      default: true,
      required: true,
    },
  },
  {
    // Hace que mongoose cree y maneje automáticamente dos fechas: createdAt (la de creación) y updateAt (la de modificación)
    timestamps: true,
  },
);

module.exports = mongoose.model("Cabana", cabanaSchema);
