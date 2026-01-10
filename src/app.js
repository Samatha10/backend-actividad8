import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import categoriasRoutes from "./routes/categorias.routes.js";
import productosRoutes from "./routes/productos.routes.js";
import movimientosRoutes from "./routes/movimientos.routes.js";

const app = express();

// --- CONFIGURACIÓN DE LISTA BLANCA PARA DESPLIEGUE ---
const whitelist = [
  "http://localhost:5173", // Para tus pruebas locales
  "https://tu-proyecto.vercel.app" // REEMPLAZA con la URL que te dé Vercel
];

const corsOptions = {
  origin: function (origin, callback) {
    // Permitir peticiones sin origen (como Postman) o si están en la lista
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Bloqueado por CORS"));
    }
  }
};

app.use(cors(corsOptions)); // Aplicar la configuración
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/movimientos", movimientosRoutes);

export default app;
