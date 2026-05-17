const bcrypt = require("bcryptjs");
const Usuario = require("../models/Usuario");

const registrarUsuario = async (req, res) => {
  try {
    const { nombre, apellido, email, nacionalidad, dni, clave } = req.body;

    if (!nombre || !apellido || !email || !nacionalidad || !dni || !clave) {
      return res.status(400).json({
        success: false,
        message: "Todos los campos son obligatorios"
      });
    }

    const usuarioExistente = await Usuario.findOne({ email });

    if (usuarioExistente) {
      return res.status(400).json({
        success: false,
        message: "El usuario ya existe"
      });
    }

    const salt = await bcrypt.genSalt(10);
    const claveEncriptada = await bcrypt.hash(clave, salt);

    const usuario = await Usuario.create({
      nombre,
      apellido,
      email,
      nacionalidad,
      dni,
      clave: claveEncriptada
    });

    res.status(201).json({
      success: true,
      message: "Usuario registrado correctamente",
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        nacionalidad: usuario.nacionalidad,
        dni: usuario.dni
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al registrar usuario",
      error: error.message
    });
  }
};

const loginUsuario = async (req, res) => {
  try {
    const { email, clave } = req.body;

    if (!email || !clave) {
      return res.status(400).json({
        success: false,
        message: "Email y clave son obligatorios"
      });
    }

    const usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas"
      });
    }

    const claveValida = await bcrypt.compare(clave, usuario.clave);

    if (!claveValida) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas"
      });
    }

    res.json({
      success: true,
      message: "Login exitoso",
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        nacionalidad: usuario.nacionalidad,
        dni: usuario.dni
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al iniciar sesión",
      error: error.message
    });
  }
};

module.exports = {
  registrarUsuario,
  loginUsuario
};