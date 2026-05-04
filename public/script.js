import { auth, db } from "./firebaseConfig.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import {
  ref,
  set,
  get,
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-database.js";

// --- FUNÇÃO DE CADASTRO ---
async function realizarCadastro() {
  const nome = document.getElementById("cad-nome").value;
  const email = document.getElementById("cad-email").value;
  const senha = document.getElementById("senha").value;
  const confirmaSenha = document.getElementById("confirma-senha").value;
  const perfil = document.querySelector('input[name="perfil"]:checked').value;
  const msgErro = document.getElementById("msg-erro");

  // Validação básica de senha
  if (senha !== confirmaSenha) {
    msgErro.style.display = "block";
    return;
  } else {
    msgErro.style.display = "none";
  }

  try {
    // 1. Criar utilizador no Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      senha
    );
    const user = userCredential.user;

    // 2. Salvar dados adicionais (nome e perfil) no Realtime Database
    await set(ref(db, "usuarios/" + user.uid), {
      nome: nome,
      email: email,
      perfil: perfil,
      createdAt: new Date().toISOString(),
    });

    alert("Cadastro realizado com sucesso!");
    window.location.href = "TelaLogin.html"; // Redireciona para o login
  } catch (error) {
    console.error("Erro no cadastro:", error);
    alert("Erro ao cadastrar: " + error.message);
  }
}

// --- FUNÇÃO DE LOGIN ---
async function realizarLogin() {
  const email = document.getElementById("login-email").value;
  const senha = document.getElementById("login-senha").value;

  try {
    // 1. Autenticar utilizador
    const userCredential = await signInWithEmailAndPassword(auth, email, senha);
    const user = userCredential.user;

    // 2. Procurar o perfil do utilizador no Banco de Dados
    const userRef = ref(db, "usuarios/" + user.uid);
    const snapshot = await get(userRef);

    if (snapshot.exists()) {
      const userData = snapshot.val();
      const perfil = userData.perfil;

      alert(`Bem-vindo, ${userData.nome}!`);

      // 3. Redirecionamento baseado no perfil
      if (perfil === "admin") {
        window.location.href = "TelaAdmin.html";
      } else {
        window.location.href = "TelaDashboard.html";
      }
    } else {
      alert("Dados do utilizador não encontrados no banco de dados.");
    }
  } catch (error) {
    console.error("Erro no login:", error);
    alert("Falha no login: Verifique as suas credenciais.");
  }
}

// --- TORNAR AS FUNÇÕES DISPONÍVEIS PARA O HTML ---
// Como o script é um "module", o onclick do HTML não as encontra sozinho.
// Esta parte "exporta" as funções para o objeto global window.
window.realizarCadastro = realizarCadastro;
window.realizarLogin = realizarLogin;
