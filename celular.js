// Função utilitária para delay
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Função para digitar texto simulando o usuário
async function digitar(input, texto) {
  input.focus();
  input.value = "";
  for (let char of texto) {
    input.value += char;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await sleep(20); // 50ms entre cada letra
  }
}

(async () => {
  // --- PASSOS INICIAIS ---
  const opcaoDHL = document.querySelector('input[value="DHL"]');
  if(opcaoDHL) opcaoDHL.click();
  await sleep(500);

  const inputNumero = document.querySelector('input[placeholder="O número não pode ser 0"]');
  if(inputNumero) await digitar(inputNumero, "9889116");
  await sleep(500);

  // Nome → no input correto
  const inputNome = document.querySelector('input[aria-labelledby="QuestionId_r54b6254d6edc4bedba8237240549c15f QuestionInfo_r54b6254d6edc4bedba8237240549c15f"]');
  if(inputNome) await digitar(inputNome, "BRYAN PAZAMESKAS");
  await sleep(500);

  const opcaoTurno = document.querySelector('input[value="2º TURNO"]');
  if(opcaoTurno) opcaoTurno.click();
  await sleep(500);

  // Botão correto → "Seguinte"
  const botaoAvancar = document.querySelector('button[aria-label="Seguinte"]');
  if(botaoAvancar) botaoAvancar.click();
  await sleep(500);

  const dropdownService = document.querySelector('#r703f7b22980d4280819d3b691e356e0c_placeholder_content');
  if(dropdownService) dropdownService.click();
  await sleep(500);

  const opcaoService = Array.from(document.querySelectorAll('div[role="option"]')).find(el => el.textContent.includes("SERVICE CENTER"));
  if(opcaoService) opcaoService.click();
  await sleep(500);

  const dropdownZona = document.querySelector('#r73878c3dca894abda8b2354f827601be_placeholder_content');
  if(dropdownZona) dropdownZona.click();
  await sleep(500);

  const opcaoZona = Array.from(document.querySelectorAll('div[role="option"]')).find(el => el.textContent.includes("ZONA NORTE"));
  if(opcaoZona) opcaoZona.click();
  await sleep(500);

  const dropdownDoca = document.querySelector('#r3ef92df655554cdf8d049c02364d0452_placeholder_content');
  if(dropdownDoca) dropdownDoca.click();
  await sleep(500);

  const opcaoDoca = Array.from(document.querySelectorAll('div[role="option"]')).find(el => el.textContent.includes("DOCA"));
  if(opcaoDoca) opcaoDoca.click();
  await sleep(500);

  const inputInsucesso = document.querySelector('input[placeholder="Insira sua resposta"]');
  if(inputInsucesso) await digitar(inputInsucesso, "INSUCESSO");
  await sleep(500);

  const inputData = document.querySelector('#DatePicker0-label');
  if(inputData) {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const ano = hoje.getFullYear();
    const dataFormatada = `${dia}/${mes}/${ano}`;
    await digitar(inputData, dataFormatada);
  }
  await sleep(500);

  const opcaoPiramide = document.querySelector('input[value="PIRÂMIDE"]');
  if(opcaoPiramide) opcaoPiramide.click();
  await sleep(500);

  const opcaoComportamento = document.querySelector('input[value="COMPORTAMENTO"]');
  if(opcaoComportamento) opcaoComportamento.click();
  await sleep(500);

  // --- NOVOS PASSOS ---

  // Digitar "INSUCESSO"
  const inputExtra1 = document.querySelector('input[aria-label="Texto de linha única"][placeholder="Introduza a sua resposta"]');
  if(inputExtra1) await digitar(inputExtra1, "INSUCESSO");
  await sleep(500);

  // Dropdown SEGURANÇA PARA TRANSPORTE
  const dropdownSeguranca = document.querySelector('#ree259ec766ba4a7dacef6f906c2c7235_placeholder_content');
  if(dropdownSeguranca) dropdownSeguranca.click();
  await sleep(500);

  const opcaoSeguranca = Array.from(document.querySelectorAll('div[role="option"]')).find(el => el.textContent.includes("SEGURANÇA PARA TRANSPORTE"));
  if(opcaoSeguranca) opcaoSeguranca.click();
  await sleep(500);

  // Dropdown UTILIZAR O CELULAR ENQUANTO DIRIGE
  const dropdownCelular = document.querySelector('#r744545c2944f4dd8bac5715438552001_placeholder_content');
  if(dropdownCelular) dropdownCelular.click();
  await sleep(500);

  const opcaoCelular = Array.from(document.querySelectorAll('div[role="option"]')).find(el => el.textContent.includes("UTILIZAR O CELULAR ENQUANTO DIRIGE"));
  if(opcaoCelular) opcaoCelular.click();
  await sleep(500);

  // Digitar PLACA
  const inputPlaca = document.querySelector('input[aria-labelledby="QuestionId_r7e07536c476a40de8c1dda6269b67fa0 QuestionInfo_r7e07536c476a40de8c1dda6269b67fa0"]');
  if(inputPlaca) await digitar(inputPlaca, "PLACA1234");
  await sleep(500);

  // Radio "TERCEIRO"
  const radioTerceiro = document.querySelector('input[type="radio"][value="TERCEIRO"]');
  if(radioTerceiro) radioTerceiro.click();
  await sleep(500);

  // Digitar "MELI"
  const inputMeli = document.querySelector('input[aria-labelledby="QuestionId_rc8bbe00575e24862b2863516c1819531 QuestionInfo_rc8bbe00575e24862b2863516c1819531"]');
  if(inputMeli) await digitar(inputMeli, "MELI");
  await sleep(500);

  // --- TEXTAREAS ---

  // Digitar em textarea: "Dirigindo usando celular"
  const textareaCelular = document.querySelector('textarea[aria-labelledby="QuestionId_r90130faccbd545289a50d1d9b898d9c9 QuestionInfo_r90130faccbd545289a50d1d9b898d9c9"]');
  if(textareaCelular) await digitar(textareaCelular, "Dirigindo usando celular");
  await sleep(500);

  // Digitar em textarea: "Melhor orientação e fiscalização"
  const textareaOrientacao = document.querySelector('textarea[aria-labelledby="QuestionId_rc16c50070fd94f689214f522b01c3cb5 QuestionInfo_rc16c50070fd94f689214f522b01c3cb5"]');
  if(textareaOrientacao) await digitar(textareaOrientacao, "Melhor orientação e fiscalização");
  await sleep(500);

})();
