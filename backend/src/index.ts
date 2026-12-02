import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "./config";
import authRoutes from "./routes/authRoutes";
import { initDB, pool } from "./database";
import projectsRoutes from "./routes/projectsRoutes";
import { protect } from "./middlewares/authMiddleware";
import materialsRoutes from "./routes/materialsRoutes";
import userPermissionRoutes from "./routes/userPermissionRoutes";
import donationsRoutes from "./routes/donationsRoutes";

const app = express();

app.set("trust proxy", 1);

app.use(
  cors({
    origin: config.frontendUrl,
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/projects", projectsRoutes);
app.use("/permissions", protect, userPermissionRoutes);
app.use("/materials", materialsRoutes);
app.use("/donations", donationsRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

export { app };

if (process.env.NODE_ENV !== "test") {
  app.listen(config.port, async () => {
    
    for (let attempt = 1; attempt <= 30; attempt++) {
      try {
        await pool.query("SELECT 1");
        await initDB();
        console.log(`✅ Banco conectado`);
        console.log(`🚀 Servidor rodando em http://localhost:${config.port}`);
        return;
      } catch (err) {
        console.error(
          `❌ Erro ao conectar no banco (tentativa ${attempt}/30)`,
          (err as Error).message
        );
        await new Promise((r) => setTimeout(r, 2000));
      }
    }
    console.error("❌ Não foi possível conectar ao banco. Encerrando.");
    process.exit(1);
  });
}
