
const nomeInput = document.getElementById("nomeProduto");
const precoInput = document.getElementById("precoProduto");
const categoriaInput = document.getElementById("categoriaProduto");
const listaProdutos = document.getElementById("listaProdutos");
const msgErro = document.getElementById("msgErro");
const totalPrecoEl = document.getElementById("totalPreco");
const mediaPrecoEl = document.getElementById("mediaPreco");

let produtos = [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarProduto);

// Função para cadastrar produto
function cadastrarProduto() {
  const nome = nomeInput.value.trim();
  const preco = parseFloat(precoInput.value.trim());
  const categoria = categoriaInput.value;

  msgErro.textContent = "";

  // Validações
  if (!nome) {
    msgErro.textContent = "Informe o nome do produto.";
    return;
  }
  if (isNaN(preco) || preco <= 0) {
    msgErro.textContent = "Preço inválido: deve ser maior que 0.";
    return;
  }
  if (!categoria) {
    msgErro.textContent = "Selecione uma categoria.";
    return;
  }

  produtos.push({ nome, preco, categoria });
  limparFormulario();
  atualizarTabela();
  calcularTotais();
}

// Limpa os campos do formulário
function limparFormulario() {
  nomeInput.value = "";
  precoInput.value = "";
  categoriaInput.value = "";
}

// Atualiza a tabela
function atualizarTabela(lista = produtos) {
  listaProdutos.innerHTML = "";
  lista.forEach((p, index) => {
    listaProdutos.innerHTML += `
      <tr>
        <td>${p.nome}</td>
        <td>R$ ${p.preco.toFixed(2)}</td>
        <td>${p.categoria}</td>
        <td>
          <button onclick="editarProduto(${index})">Editar</button>
          <button onclick="excluirProduto(${index})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

// Calcula total e média
function calcularTotais() {
  if (produtos.length === 0) {
    totalPrecoEl.textContent = "R$ 0,00";
    mediaPrecoEl.textContent = "R$ 0,00";
    return;
  }
  const total = produtos.reduce((acc, p) => acc + p.preco, 0);
  const media = total / produtos.length;
  totalPrecoEl.textContent = `R$ ${total.toFixed(2)}`;
  mediaPrecoEl.textContent = `R$ ${media.toFixed(2)}`;
}

// Excluir produto
function excluirProduto(index) {
  if (confirm(`Remover o produto "${produtos[index].nome}"?`)) {
    produtos.splice(index, 1);
    atualizarTabela();
    calcularTotais();
  }
}

// Editar produto
function editarProduto(index) {
  const produto = produtos[index];
  nomeInput.value = produto.nome;
  precoInput.value = produto.preco;
  categoriaInput.value = produto.categoria;
  produtos.splice(index, 1);
  atualizarTabela();
  calcularTotais();
}

// Filtros
document.getElementById("filtroNome").addEventListener("input", filtrarTabela);
document.getElementById("filtroPreco").addEventListener("input", filtrarTabela);
document.getElementById("filtroCategoria").addEventListener("input", filtrarTabela);

function filtrarTabela() {
  const filtroNome = document.getElementById("filtroNome").value.toLowerCase();
  const filtroPreco = document.getElementById("filtroPreco").value;
  const filtroCategoria = document.getElementById("filtroCategoria").value.toLowerCase();

  const listaFiltrada = produtos.filter(p => {
    const nomeOk = p.nome.toLowerCase().includes(filtroNome);
    const categoriaOk = p.categoria.toLowerCase().includes(filtroCategoria);
    const precoOk = filtroPreco ? p.preco >= parseFloat(filtroPreco) : true;
    return nomeOk && categoriaOk && precoOk;
  });

  atualizarTabela(listaFiltrada);
}
