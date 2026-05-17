const mongoose = require("mongoose");

const inscripcionSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    exposicion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exposicion",
      required: true
    }
  },
  {
    timestamps: true
  }
);

inscripcionSchema.index({ usuario: 1, exposicion: 1 }, { unique: true });

module.exports = mongoose.model("Inscripcion", inscripcionSchema);