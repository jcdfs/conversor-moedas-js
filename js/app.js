//"https://open.er-api.com/v6/latest/BRL"

async function preencherSelects() {
  const resposta = await fetch("https://open.er-api.com/v6/latest/BRL");
  const dados = await resposta.json();
  const moedas = Object.keys(dados.rates);

  const selectOrigem = document.getElementById("moedaOrigem");
  const selectDestino = document.getElementById("moedaDestino");

  moedas.forEach((moeda) => {
    const optOrigem = new Option(moeda, moeda);
    const optDestino = new Option(moeda, moeda);

    selectOrigem.appendChild(optOrigem);
    selectDestino.appendChild(optDestino);
  });

  selectOrigem.value = "BRL";
  selectDestino.value = "USD";
}

async function converterMoeda() {
  const valor = document.getElementById("valor").value;
  const origem = document.getElementById("moedaOrigem").value;
  const destino = document.getElementById("moedaDestino").value;
  const campoResultado = document.getElementById("resultado");

  if (valor === "") {
    campoResultado.innerText = "Digite um valor!";
    return;
  }

  try {
    const resposta = await fetch(`https://open.er-api.com/v6/latest/${origem}`);
    const dados = await resposta.json();

    const taxa = dados.rates[destino];
    const total = valor * taxa;

    const formatador = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: destino,
    });

    campoResultado.innerText = `${valor} ${origem} = ${formatador.format(
      total
    )}`;
  } catch (error) {
    campoResultado.innerText = "Erro na conexão.";
  }
}

preencherSelects();
document
  .getElementById("converterBtn")
  .addEventListener("click", converterMoeda);
