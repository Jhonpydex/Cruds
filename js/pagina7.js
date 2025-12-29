const nomeInput = document.getElementById("nome");
const ingredientesInput = document.getElementById("ingredientes");
const modoPreparoInput = document.getElementById("modoPreparo");
const listaReceitas = document.getElementById("listaReceitas");
const filtroIngrediente = document.getElementById("filtroIngrediente");

let receitas = JSON.parse(localStorage.getItem("receitas")) || [];

document
  .getElementById("btnCadastrar")
  .addEventListener("click", cadastrarReceita);
filtroIngrediente.addEventListener("input", filtrarPorIngrediente);

function cadastrarReceita() {
  const nome = nomeInput.value.trim();
  const ingredientes = ingredientesInput.value.split(",").map((i) => i.trim());
  const modoPreparo = modoPreparoInput.value.trim();

  if (!nome || ingredientes.length === 0 || !modoPreparo) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  receitas.push({ nome, ingredientes, modoPreparo });
  salvarLocalStorage();
  limparFormulario();
  atualizarCards();
}

function limparFormulario() {
  nomeInput.value = "";
  ingredientesInput.value = "";
  modoPreparoInput.value = "";
}

function salvarLocalStorage() {
  localStorage.setItem("receitas", JSON.stringify(receitas));
}

function atualizarCards(lista = receitas) {
  listaReceitas.innerHTML = "";
  lista.forEach((r, index) => {
    listaReceitas.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; border-radius:8px; background:#fff;">
        <h3>${r.nome}</h3>
        <p><strong>Ingredientes:</strong> ${r.ingredientes.join(", ")}</p>
        <p><strong>Modo de Preparo:</strong> ${r.modoPreparo}</p>
        <button onclick="editarReceita(${index})">Editar</button>
        <button onclick="excluirReceita(${index})">Excluir</button>
      </div>
    `;
  });
}

function excluirReceita(index) {
  if (confirm(`Remover a receita "${receitas[index].nome}"?`)) {
    receitas.splice(index, 1);
    salvarLocalStorage();
    atualizarCards();
  }
}

function editarReceita(index) {
  const receita = receitas[index];
  nomeInput.value = receita.nome;
  ingredientesInput.value = receita.ingredientes.join(", ");
  modoPreparoInput.value = receita.modoPreparo;
  receitas.splice(index, 1);
  salvarLocalStorage();
  atualizarCards();
}

function filtrarPorIngrediente() {
  const filtro = filtroIngrediente.value.toLowerCase();
  const listaFiltrada = receitas.filter((r) =>
    r.ingredientes.some((i) => i.toLowerCase().includes(filtro))
  );
  atualizarCards(listaFiltrada);
}

// Inicializa cards
atualizarCards();
