container.innerHTML = `
  <strong>Nome do Tomador:</strong> ${proposta.tomador}<br>
  <strong>CNPJ ou CPF:</strong> ${proposta.documento}<br>
  <strong>E-mail:</strong> ${proposta.email}<br>
  <strong>Telefone:</strong> ${proposta.telefone}<br>
  <strong>Tipo de Garantia:</strong> ${proposta.tipo}<br>
  <strong>Valor do Contrato:</strong> R$ ${parseFloat(proposta.valorContrato).toFixed(2)}<br>
  <strong>Valor da IS (5%):</strong> R$ ${parseFloat(proposta.valorIS).toFixed(2)}<br>
  <strong>Início da Vigência:</strong> ${proposta.vigenciaInicio}<br>
  <strong>Fim da Vigência:</strong> ${proposta.vigenciaFim}<br>
  <strong>Prazo em Dias:</strong> ${proposta.prazoDias} dias
`;