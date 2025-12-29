const tituloInput = document.getElementById("titulo");
const generoInput = document.getElementById("genero");
const anoInput = document.getElementById("ano");
const sinopseInput = document.getElementById("sinopse");
const imagemInput = document.getElementById("imagem");
const catalogo = document.getElementById("catalogo");

let filmes = JSON.parse(localStorage.getItem("filmes")) || [];

document
  .getElementById("btnCadastrar")
  .addEventListener("click", cadastrarFilme);

function cadastrarFilme() {
  const titulo = tituloInput.value.trim();
  const genero = generoInput.value.trim();
  const ano = parseInt(anoInput.value.trim());
  const sinopse = sinopseInput.value.trim();
  const imagem = imagemInput.value.trim();

  if (!titulo || !genero || isNaN(ano) || !sinopse || !imagem) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  filmes.push({ titulo, genero, ano, sinopse, imagem });
  salvarLocalStorage();
  limparFormulario();
  atualizarCatalogo();
}

function limparFormulario() {
  tituloInput.value = "";
  generoInput.value = "";
  anoInput.value = "";
  sinopseInput.value = "";
  imagemInput.value = "";
}

function salvarLocalStorage() {
  localStorage.setItem("filmes", JSON.stringify(filmes));
}

function atualizarCatalogo() {
  catalogo.innerHTML = "";
  filmes.forEach((f, index) => {
    catalogo.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; border-radius:8px; background:#fff;">
        ${f.imagem}
        <h3>${f.titulo} (${f.ano})</h3>
        <p><strong>Gênero:</strong> ${f.genero}</p>
        <p><strong>Sinopse:</strong>${f.sinopse}</p>
        <button onclick="editarFilme(${index})">Editar</button>
        <button onclick="excluirFilme(${index})">Excluir</button>
      </div>
    `;
  });
}

function excluirFilme(index) {
  if (confirm(`Remover o filme "${filmes[index].titulo}"?`)) {
    filmes.splice(index, 1);
    salvarLocalStorage();
    atualizarCatalogo();
  }
}

function editarFilme(index) {
  const filme = filmes[index];
  tituloInput.value = filme.titulo;
  generoInput.value = filme.genero;
  anoInput.value = filme.ano;
  sinopseInput.value = filme.sinopse;
  imagemInput.value = filme.imagem;
  filmes.splice(index, 1);
  salvarLocalStorage();
  atualizarCatalogo();
}

// Inicializa catálogo
atualizarCatalogo();
