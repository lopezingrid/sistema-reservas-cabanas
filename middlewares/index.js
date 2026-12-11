const ExpressError = require("../utils/ExpressError");

// Función middleware para validar cualquier esquema de Joi
module.exports.validar = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      const msg = error.details.map((el) => el.message).join(",");
      throw new ExpressError(msg, 400);
    } else {
      next();
    }
  };
};
