const nomeInput = document.getElementById("nome");
const generoInput = document.getElementById("genero");
const plataformaInput = document.getElementById("plataforma");
const anoInput = document.getElementById("ano");
const listaGames = document.getElementById("listaGames");
const filtroNome = document.getElementById("filtroNome");
const contador = document.getElementById("contador");

let games = JSON.parse(localStorage.getItem("games")) || [];

document
  .getElementById("btnCadastrar")
  .addEventListener("click", cadastrarGame);
filtroNome.addEventListener("input", filtrarPorNome);

function cadastrarGame() {
  const nome = nomeInput.value.trim();
  const genero = generoInput.value.trim();
  const plataforma = plataformaInput.value.trim();
  const ano = parseInt(anoInput.value);

  if (!nome || !genero || !plataforma || isNaN(ano)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  if (ano < 1980 || ano > 2099) {
    alert("Ano inválido! Deve estar entre 1980 e 2099.");
    return;
  }

  games.push({ nome, genero, plataforma, ano });
  salvarLocalStorage();
  limparFormulario();
  atualizarCards();
}

function limparFormulario() {
  nomeInput.value = "";
  generoInput.value = "";
  plataformaInput.value = "";
  anoInput.value = "";
}

function salvarLocalStorage() {
  localStorage.setItem("games", JSON.stringify(games));
}

function atualizarCards(lista = games) {
  listaGames.innerHTML = "";
  lista.forEach((g, index) => {
    listaGames.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; border-radius:8px; background:#f9f9f9;">
        <h3>${g.nome}</h3>
        <p><strong>Gênero:</strong> ${g.genero}</p>
        <p><strong>Plataforma:</strong> ${g.plataforma}</p>
        <p><strong>Ano:</strong> ${g.ano}</p>
        <button onclick="editarGame(${index})">Editar</button>
        <button onclick="excluirGame(${index})">Excluir</button>
      </div>
    `;
  });
  atualizarContador(lista.length);
}

function atualizarContador(total) {
  contador.textContent = `Total de registros: ${total}`;
}

function excluirGame(index) {
  if (confirm(`Remover o game "${games[index].nome}"?`)) {
    games.splice(index, 1);
    salvarLocalStorage();
    atualizarCards();
  }
}

function editarGame(index) {
  const game = games[index];
  nomeInput.value = game.nome;
  generoInput.value = game.genero;
  plataformaInput.value = game.plataforma;
  anoInput.value = game.ano;
  games.splice(index, 1);
  salvarLocalStorage();
  atualizarCards();
}

function filtrarPorNome() {
  const filtro = filtroNome.value.toLowerCase();
  const listaFiltrada = games.filter((g) =>
    g.nome.toLowerCase().includes(filtro)
  );
  atualizarCards(listaFiltrada);
}

// Inicializa cards
atualizarCards();
