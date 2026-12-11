const Usuario = require("../models/usuario");
const catchAsync = require("../utils/catchAsync");

// Mostrar form de registro
// module.exports.mostrarFormRegister = async (req, res) => {
//   res.render("usuario/register", { ocultarNavbar: true });
// };

// Procesar usuario registrado
module.exports.crearUsuario = catchAsync(async (req, res) => {
  const usuario = new Usuario(req.body);
  await usuario.save(); // El pre('save') del modelo encripta la clave antes de guardar
  req.session.usuario_id = usuario._id;

  res.status(201).json({
    success: true,
    usuario: { _id: usuario._id, nombreUsuario: usuario.nombreUsuario },
    mensaje: "Usuario registrado y logueado correctamente",
  });
});

// Mostrar form de inicio de sesión
// module.exports.mostrarFormInicioSesion = catchAsync(async (req, res) => {
//   res.render("usuario/login", { ocultarNavbar: true });
// });

// Procesar inicio de sesión
module.exports.iniciarSesion = catchAsync(async (req, res) => {
  console.log("BODY RECIBIDO:", req.body);
  const { nombreUsuario, contrasena } = req.body;
  const usuario = await Usuario.findAndValidate(nombreUsuario, contrasena);

  if (usuario) {
    // Le defini la propiedad 'usuario_id' a la sesión para darle "memoria" al servidor y recordar quién es la persona que está navegando.
    req.session.usuario_id = usuario._id;

    res.json({
      success: true,
      usuario: { _id: usuario._id, nombreUsuario: usuario.nombreUsuario },
      mensaje: "¡Inicio de sesión exitoso!",
    });
  } else {
    res.status(401).json({
      success: false,
      error: "Usuario o contraseña incorrectos",
    });
  }
});

module.exports.verificarSesion = async (req, res) => {
  if (req.session.usuario_id) {
    const Usuario = require("../models/usuario");
    const user = await Usuario.findById(req.session.usuario_id);
    return res.json({ usuario: user });
  } else {
    return res.status(401).json({ error: "No hay sesión activa" });
  }
};

// module.exports.mostrarFormCerrarSesion = catchAsync(async (req, res) => {
//   res.render("usuario/logout");
// });

module.exports.cerrarSesion = catchAsync(async (req, res) => {
  // req.session.usuario_id = null;
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: "No se pudo cerrar la sesión" });
    }

    // Limpiamos la cookie del navegador y mandamos JSON en vez de redirigir
    res.clearCookie("connect".sid);
    res.json({ success: true, mensaje: "Sesión cerrada correctamente" });
  });
});
