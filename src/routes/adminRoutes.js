import express from "express";
import * as adminController from "../controllers/adminController.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Definição das rotas
router.post("/atleta", upload.single("foto"), adminController.addAtletaComFoto);
router.get("/atletas", adminController.getTodosAtletas);
router.post("/tempo", adminController.addTempo);
router.get("/performance/:atletaId", adminController.getPerformance);

export default router; // Esta linha resolve o erro do "export named default"
