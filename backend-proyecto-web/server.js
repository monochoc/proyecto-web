require("dotenv").config();

const app = require("./app");
const conectarDB = require("./src/config/db");

const PORT = process.env.PORT || 4000;

const iniciarServidor = async () => {
  await conectarDB();

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
};

iniciarServidor();