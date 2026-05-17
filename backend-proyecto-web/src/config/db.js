const dns = require("dns");
const mongoose = require("mongoose");

// Forzar DNS para que Node pueda resolver mongodb+srv de MongoDB Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Conexión a MongoDB establecida correctamente");
  } catch (error) {
    console.error("Error al conectar a MongoDB:", error.message);
    process.exit(1);
  }
};

module.exports = conectarDB;