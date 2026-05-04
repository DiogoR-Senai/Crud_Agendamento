import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
// Serve os arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, "../public")));

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);

// Redireciona qualquer rota não encontrada para o login
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/TelaLogin.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
