import { db, storage } from "../config/firebaseConfig.js";
import { ref as dRef, push, set, get } from "firebase/database";
import { ref as sRef, uploadBytes, getDownloadURL } from "firebase/storage";
import AtletaModel from "../models/atletaModel.js";
import TempoModel from "../models/tempoModel.js";

export const addAtletaComFoto = async (req, res) => {
  try {
    const { nome, turma } = req.body;
    const file = req.file;
    const storageRef = sRef(
      storage,
      `fotos/${Date.now()}_${file.originalname}`
    );
    await uploadBytes(storageRef, file.buffer);
    const url = await getDownloadURL(storageRef);

    await set(push(dRef(db, "atletas")), AtletaModel(nome, turma, url));
    res.status(201).json({ message: "Atleta criado" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getTodosAtletas = async (req, res) => {
  try {
    const snap = await get(dRef(db, "atletas"));
    res.json(snap.val() || {});
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const addTempo = async (req, res) => {
  const { atletaId, tempoSegundos } = req.body;
  await push(
    dRef(db, `tempos/${atletaId}`),
    TempoModel(atletaId, tempoSegundos)
  );
  res.status(201).json({ message: "Tempo registrado" });
};

export const getPerformance = async (req, res) => {
  const snap = await get(dRef(db, `tempos/${req.params.atletaId}`));
  if (!snap.exists()) return res.status(404).json({ error: "Sem dados" });

  const dados = Object.values(snap.val());
  const tempos = dados.map((d) => d.tempo);
  res.json({
    melhor: Math.min(...tempos),
    atual: tempos[tempos.length - 1],
    media: (tempos.reduce((a, b) => a + b, 0) / tempos.length).toFixed(2),
    historico: dados,
  });
};
