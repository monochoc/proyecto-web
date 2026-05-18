const Usuario = require("../models/Usuario");
const Exposicion = require("../models/Exposicion");
const Inscripcion = require("../models/Inscripcion");

const crearInscripcion = async (req, res) => {
  try {
    const { usuarioId, exposicionId } = req.body;

    if (!usuarioId || !exposicionId) {
      return res.status(400).json({
        success: false,
        message: "usuarioId y exposicionId son obligatorios"
      });
    }

    const usuario = await Usuario.findById(usuarioId);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: "Usuario no encontrado"
      });
    }

    const exposicion = await Exposicion.findById(exposicionId);

    if (!exposicion) {
      return res.status(404).json({
        success: false,
        message: "Exposición no encontrada"
      });
    }

    if (!exposicion.activa) {
      return res.status(400).json({
        success: false,
        message: "La exposición no está activa"
      });
    }

    const inscripcionExistente = await Inscripcion.findOne({
      usuario: usuarioId,
      exposicion: exposicionId
    });

    if (inscripcionExistente) {
      return res.status(400).json({
        success: false,
        message: "El usuario ya está inscrito en esta exposición"
      });
    }

    const inscripcion = await Inscripcion.create({
      usuario: usuarioId,
      exposicion: exposicionId
    });

    const inscripcionCompleta = await Inscripcion.findById(inscripcion._id)
      .populate("usuario", "nombre apellido email")
      .populate("exposicion", "codigo tema fecha hora expositor plataforma activa");

    res.status(201).json({
      success: true,
      message: "Inscripción realizada correctamente",
      inscripcion: inscripcionCompleta
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al crear inscripción",
      error: error.message
    });
  }
};

const listarInscripciones = async (req, res) => {
  try {
    const inscripciones = await Inscripcion.find()
      .populate("usuario", "nombre apellido email")
      .populate("exposicion", "codigo tema fecha hora expositor plataforma activa")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      total: inscripciones.length,
      inscripciones
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al listar inscripciones",
      error: error.message
    });
  }
};

const eliminarInscripcion = async (req, res) => {
  try {
    const { id } = req.params;

    const inscripcion = await Inscripcion.findByIdAndDelete(id);

    if (!inscripcion) {
      return res.status(404).json({
        success: false,
        message: "Inscripción no encontrada"
      });
    }

    res.json({
      success: true,
      message: "Inscripción eliminada correctamente"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al eliminar inscripción",
      error: error.message
    });
  }
};

module.exports = {
  crearInscripcion,
  listarInscripciones,
  eliminarInscripcion
};