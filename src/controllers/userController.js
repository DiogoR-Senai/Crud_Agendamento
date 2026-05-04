import { auth, db } from "../config/firebaseConfig.js";
const { ref, get, update, remove } = require("firebase/database");

exports.getProfile = async (req, res) => {
  const { uid } = req.params;
  try {
    const userRef = ref(db, `usuarios/${uid}`);
    const snapshot = await get(userRef);
    if (snapshot.exists()) {
      res.status(200).json(snapshot.val());
    } else {
      res.status(404).json({ message: "Usuário não encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  const { uid } = req.params;
  const updates = req.body;
  try {
    const userRef = ref(db, `usuarios/${uid}`);
    await update(userRef, {
      ...updates,
      atualizadoEm: new Date().toISOString(),
    });
    res.status(200).json({ message: "Perfil atualizado!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteProfile = async (req, res) => {
  const { uid } = req.params;
  try {
    await remove(ref(db, `usuarios/${uid}`));
    res.status(200).json({ message: "Perfil deletado!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
