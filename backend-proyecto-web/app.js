const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/authRoutes");
const exposicionRoutes = require("./src/routes/exposicionRoutes");
const inscripcionRoutes = require("./src/routes/inscripcionRoutes");

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000"
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API backend proyecto web funcionando"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/exposiciones", exposicionRoutes);
app.use("/api/inscripciones", inscripcionRoutes);

module.exports = app;