const express = require("express");
const {
  listarExposiciones,
  listarExposicionesActivas
} = require("../controllers/exposicionController");

const router = express.Router();

router.get("/", listarExposiciones);
router.get("/activas", listarExposicionesActivas);

module.exports = router;