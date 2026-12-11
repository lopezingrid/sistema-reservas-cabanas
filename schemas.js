// Este archivo tiene los Validations Schemas

const Joi = require("joi");

module.exports.reservaSchema = Joi.object({
  reserva: Joi.object({
    huespedNombre: Joi.string().trim().min(3).max(50).required().messages({
      "string.empty": "El nombre del huésped es obligatorio",
      "string.min": "El nombre debe tener al menos 3 caracteres",
    }),
    // huespedTelefono: Joi.string().allow("", null), TENDRIA Q AGREGARLO AL MODELO SI LO QUIERO
    cantidadHuespedes: Joi.number()
      .integer()
      .min(1)
      .max(20)
      .required()
      .messages({
        "number.min": "Debe ingresar al menos 1 huésped",
      }),
    fechaCheckIn: Joi.string().required(),
    fechaCheckOut: Joi.string().required(),
    estado: Joi.string()
      .valid("pago", "pendiente de pago", "cancelado")
      .default("pendiente de pago"),
    limpiezaPrevia: Joi.string()
      .valid("pendiente", "limpio")
      .default("pendiente"),
    distribucionCamas: Joi.string().allow("", null),
    cabana: Joi.string().required(), // ID de MongoDB
    notas: Joi.string().allow("", null),
    fechaLimitePago: Joi.string().allow("", null),
    ocultoEnCalendario: Joi.boolean().optional().allow("", null),
  }).required(),
});

module.exports.cabanaSchema = Joi.object({
  cabana: Joi.object({
    nombre: Joi.string().trim().required().messages({
      "string.empty": "El nombre de la cabaña es obligatorio",
      "any.required": "El nombre de la cabaña es obligatorio",
    }),

    capacidad: Joi.number().integer().min(1).required().messages({
      "number.base": "La capacidad debe ser un número válido",
      "number.min": "La capacidad debe ser de al menos 1 persona",
      "any.required": "La capacidad es obligatoria",
    }),

    disponibleParaAlquilar: Joi.boolean().default(true),
  }).required(),
});

module.exports.usuarioSchema = Joi.object({
  nombreUsuario: Joi.string().trim().required().messages({
    "string.empty": "El nombre de usuario no puede estar en blanco",
    "any.required": "El nombre de usuario es obligatorio",
  }),
  contrasena: Joi.string().required().messages({
    "string.empty": "La contraseña no puede estar en blanco",
    "any.required": "La contraseña es obligatoria",
  }),
});
