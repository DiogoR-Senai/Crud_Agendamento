// Apenas uma representação lógica para o seu código
const UserProfile = (nome, email, bio, fotoUrl) => ({
  nome,
  email,
  bio: bio || "Sem biografia",
  fotoUrl: fotoUrl || "",
  atualizadoEm: new Date().toISOString(),
});

module.exports = UserProfile;
