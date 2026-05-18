const mongoose = require("mongoose");

const exposicionSchema = new mongoose.Schema(
  {
    codigo: {
      type: Number,
      required: true,
      unique: true
    },
    fecha: {
      type: String,
      required: true
    },
    hora: {
      type: String,
      required: true
    },
    tema: {
      type: String,
      required: true
    },
    expositor: {
      type: String,
      required: true
    },
    plataforma: {
      type: String,
      required: true
    },
    activa: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Exposicion", exposicionSchema);