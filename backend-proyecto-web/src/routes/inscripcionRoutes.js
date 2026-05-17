const express = require("express");
const {
  crearInscripcion,
  listarInscripciones,
  eliminarInscripcion
} = require("../controllers/inscripcionController");

const router = express.Router();

router.post("/", crearInscripcion);
router.get("/", listarInscripciones);
router.delete("/:id", eliminarInscripcion);

module.exports = router;