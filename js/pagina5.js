const tituloInput = document.getElementById("titulo");
const autorInput = document.getElementById("autor");
const anoInput = document.getElementById("ano");
const statusInput = document.getElementById("status");
const listaLivros = document.getElementById("listaLivros");
const msgErro = document.getElementById("msgErro");
const filtroStatus = document.getElementById("filtroStatus");

let livros = JSON.parse(localStorage.getItem("livros")) || [];

document
  .getElementById("btnCadastrar")
  .addEventListener("click", cadastrarLivro);
filtroStatus.addEventListener("change", filtrarPorStatus);

function cadastrarLivro() {
  const titulo = tituloInput.value.trim();
  const autor = autorInput.value.trim();
  const ano = parseInt(anoInput.value.trim());
  const status = statusInput.value;

  msgErro.textContent = "";

  // Validações
  if (!titulo || !autor || isNaN(ano) || !status) {
    msgErro.textContent = "Preencha todos os campos corretamente.";
    return;
  }

  // Bloquear títulos duplicados
  if (livros.some((l) => l.titulo.toLowerCase() === titulo.toLowerCase())) {
    msgErro.textContent = "Este título já existe na biblioteca.";
    return;
  }

  livros.push({ titulo, autor, ano, status });
  salvarLocalStorage();
  limparFormulario();
  atualizarTabela();
}

function limparFormulario() {
  tituloInput.value = "";
  autorInput.value = "";
  anoInput.value = "";
  statusInput.value = "";
}

function salvarLocalStorage() {
  localStorage.setItem("livros", JSON.stringify(livros));
}

function atualizarTabela(lista = livros) {
  listaLivros.innerHTML = "";
  lista.forEach((l, index) => {
    listaLivros.innerHTML += `
      <tr>
        <td>${l.titulo}</td>
        <td>${l.autor}</td>
        <td>${l.ano}</td>
        <td>${l.status}</td>
        <td>
          <button onclick="editarLivro(${index})">Editar</button>
          <button onclick="excluirLivro(${index})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function excluirLivro(index) {
  if (confirm(`Remover o livro "${livros[index].titulo}"?`)) {
    livros.splice(index, 1);
    salvarLocalStorage();
    atualizarTabela();
  }
}

function editarLivro(index) {
  const livro = livros[index];
  tituloInput.value = livro.titulo;
  autorInput.value = livro.autor;
  anoInput.value = livro.ano;
  statusInput.value = livro.status;
  livros.splice(index, 1);
  salvarLocalStorage();
  atualizarTabela();
}

function filtrarPorStatus() {
  const filtro = filtroStatus.value;
  const listaFiltrada = filtro
    ? livros.filter((l) => l.status === filtro)
    : livros;
  atualizarTabela(listaFiltrada);
}

// Inicializa tabela
atualizarTabela();
