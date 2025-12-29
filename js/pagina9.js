
const marcaInput = document.getElementById("marca");
const modeloInput = document.getElementById("modelo");
const anoInput = document.getElementById("ano");
const corInput = document.getElementById("cor");
const listaVeiculos = document.getElementById("listaVeiculos");
const filtroMarca = document.getElementById("filtroMarca");

let veiculos = JSON.parse(localStorage.getItem("veiculos")) || [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarVeiculo);
document.getElementById("btnOrdenar").addEventListener("click", ordenarPorAno);
filtroMarca.addEventListener("input", filtrarPorMarca);

function cadastrarVeiculo() {
  const marca = marcaInput.value.trim();
  const modelo = modeloInput.value.trim();
  const ano = parseInt(anoInput.value);
  const cor = corInput.value.trim();

  if (!marca || !modelo || !cor || isNaN(ano)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  if (ano < 1900 || ano > 2099) {
    alert("Ano inválido! Deve estar entre 1900 e 2099.");
    return;
  }

  veiculos.push({ marca, modelo, ano, cor });
  salvarLocalStorage();
  limparFormulario();
  atualizarCards();
}

function limparFormulario() {
  marcaInput.value = "";
  modeloInput.value = "";
  anoInput.value = "";
  corInput.value = "";
}

function salvarLocalStorage() {
  localStorage.setItem("veiculos", JSON.stringify(veiculos));
}

function atualizarCards(lista = veiculos) {
  listaVeiculos.innerHTML = "";
  lista.forEach((v, index) => {
    listaVeiculos.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; border-radius:8px; background:#fff;">
        <h3>${v.marca} - ${v.modelo}</h3>
        <p><strong>Ano:</strong> ${v.ano}</p>
        <p><strong>Cor:</strong> ${v.cor}</p>
        <button onclick="editarVeiculo(${index})">Editar</button>
        <button onclick="excluirVeiculo(${index})">Excluir</button>
      </div>
    `;
  });
}

function excluirVeiculo(index) {
  if (confirm(`Remover o veículo "${veiculos[index].marca} ${veiculos[index].modelo}"?`)) {
    veiculos.splice(index, 1);
    salvarLocalStorage();
    atualizarCards();
  }
}

function editarVeiculo(index) {
  const veiculo = veiculos[index];
  marcaInput.value = veiculo.marca;
  modeloInput.value = veiculo.modelo;
  anoInput.value = veiculo.ano;
  corInput.value = veiculo.cor;
  veiculos.splice(index, 1);
  salvarLocalStorage();
  atualizarCards();
}

function filtrarPorMarca() {
  const filtro = filtroMarca.value.toLowerCase();
  const listaFiltrada = veiculos.filter((v) => v.marca.toLowerCase().includes(filtro));
  atualizarCards(listaFiltrada);
}

function ordenarPorAno() {
  veiculos.sort((a, b) => b.ano - a.ano); // ordem decrescente
  atualizarCards();
  salvarLocalStorage();
}

// Inicializa cards
atualizarCards();
