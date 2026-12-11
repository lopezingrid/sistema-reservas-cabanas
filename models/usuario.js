const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcrypt");

const usuarioSchema = new Schema({
  nombreUsuario: {
    type: String,
    required: [true, "Usuario no puede estar en blanco"],
  },
  contrasena: {
    type: String,
    required: [true, "Contraseña no puede estar en blanco"],
  },
});

// Es un hook de Mongoose. Justo antes de guardar cualquier usuario en la base de datos,
// encriptale la clave automáticamente
usuarioSchema.pre("save", async function (next) {
  if (!this.isModified("contrasena")) return next();
  this.contrasena = await bcrypt.hash(this.contrasena, 12);
});

// Creo un método estático propio del modelo que hace la búsqueda del usuario y la
// comparación entre la contraseña almacenada y la recién ingresada.
usuarioSchema.statics.findAndValidate = async function (
  nombreUsuario,
  contrasena,
) {
  const usuarioEncontrado = await this.findOne({ nombreUsuario });
  if (!usuarioEncontrado) return false;

  const esValido = await bcrypt.compare(
    contrasena,
    usuarioEncontrado.contrasena,
  );
  return esValido ? usuarioEncontrado : false;
};

module.exports = mongoose.model("Usuario", usuarioSchema);
