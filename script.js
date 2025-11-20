const valorContrato = document.getElementById("valorContrato");
const valorIS = document.getElementById("valorIS");
const vigenciaInicio = document.getElementById("vigenciaInicio");
const vigenciaFim = document.getElementById("vigenciaFim");
const prazoDias = document.getElementById("prazoDias");

// Cálculo do Valor da IS (IMPORTACIA SEGURADO)(5%)
valorContrato.addEventListener("input", () => {
  const valor = parseFloat(valorContrato.value);
  valorIS.value = !isNaN(valor) ? (valor * 0.05).toFixed(2) : "";
});

// Cálculo de Dias
vigenciaInicio.addEventListener("change", calcularPrazo);
vigenciaFim.addEventListener("change", calcularPrazo);

function calcularPrazo() {
  const inicio = new Date(vigenciaInicio.value);
  const fim = new Date(vigenciaFim.value);
  if (inicio && fim && fim > inicio) {
    const diff = Math.ceil((fim - inicio) / (1000 * 60 * 60 * 24));
    prazoDias.value = diff;
  } else {
    prazoDias.value = "";
  }
}

// Salvar dados da proposta e exibir alerta na pagina
function salvarProposta() {
  const proposta = {
    tomador: document.getElementById("tomador").value,
    documento: document.getElementById("documento").value,
    email: document.getElementById("email").value,
    telefone: document.getElementById("telefone").value,
    tipo: document.getElementById("tipoGarantia").value,
    valorContrato: document.getElementById("valorContrato").value,
    valorIS: document.getElementById("valorIS").value,
    vigenciaInicio: document.getElementById("vigenciaInicio").value,
    vigenciaFim: document.getElementById("vigenciaFim").value,
    prazoDias: document.getElementById("prazoDias").value
  };
  localStorage.setItem("resumoProposta", JSON.stringify(proposta));
  alert("Sua proposta foi enviada para o corretor. Logo a nossa equipe entrará em contato.");
  return true;
}