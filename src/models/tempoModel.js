const TempoModel = (atletaId, tempo) => ({
  tempo: parseFloat(tempo),
  dataSimplificada: new Date().toLocaleDateString("pt-BR"),
});
export default TempoModel;
