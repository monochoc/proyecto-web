const Exposicion = require("../models/Exposicion");

const listarExposiciones = async (req, res) => {
  try {
    const exposiciones = await Exposicion.find().sort({ codigo: 1 });

    res.json({
      success: true,
      total: exposiciones.length,
      exposiciones
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al listar exposiciones",
      error: error.message
    });
  }
};

const listarExposicionesActivas = async (req, res) => {
  try {
    const exposiciones = await Exposicion.find({ activa: true }).sort({
      codigo: 1
    });

    res.json({
      success: true,
      total: exposiciones.length,
      exposiciones
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al listar exposiciones activas",
      error: error.message
    });
  }
};

module.exports = {
  listarExposiciones,
  listarExposicionesActivas
};