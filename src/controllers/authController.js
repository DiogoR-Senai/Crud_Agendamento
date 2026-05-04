import { auth, db } from "../config/firebaseConfig.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { ref, set, get } from "firebase/database";

export const register = async (req, res) => {
  const { email, password, nome, perfil } = req.body;
  try {
    const uc = await createUserWithEmailAndPassword(auth, email, password);
    await set(ref(db, "usuarios/" + uc.user.uid), { nome, email, perfil });
    res.status(201).json({ message: "Usuário cadastrado" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const uc = await signInWithEmailAndPassword(auth, email, password);
    const snap = await get(ref(db, "usuarios/" + uc.user.uid));
    const token = await uc.user.getIdToken();
    res.status(200).json({
      token,
      perfil: snap.val().perfil,
      uid: uc.user.uid,
      nome: snap.val().nome,
    });
  } catch (e) {
    res.status(401).json({ error: "Credenciais inválidas" });
  }
};
