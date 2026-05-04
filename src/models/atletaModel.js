const AtletaModel = (nome, turma, fotoUrl) => ({
  nome,
  turma,
  fotoUrl,
  criadoEm: new Date().toISOString(),
});
export default AtletaModel;
