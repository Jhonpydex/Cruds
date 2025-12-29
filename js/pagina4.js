
const nomeInput = document.getElementById("nome");
const telefoneInput = document.getElementById("telefone");
const emailInput = document.getElementById("email");
const listaContatos = document.getElementById("listaContatos");
const filtroNome = document.getElementById("filtroNome");

let contatos = JSON.parse(localStorage.getItem("contatos")) || [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarContato);
document.getElementById("btnExportar").addEventListener("click", exportarJSON);
filtroNome.addEventListener("input", filtrarContatos);

// Função para cadastrar contato
function cadastrarContato() {
  const nome = nomeInput.value.trim();
  const telefone = telefoneInput.value.trim();
  const email = emailInput.value.trim();

  // Validações
  if (!nome || nome.length < 3) {
    alert("Nome inválido: mínimo 3 caracteres.");
    return;
  }
  if (!/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(telefone)) {
    alert("Telefone inválido. Exemplo: (99) 99999-9999");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("E-mail inválido.");
    return;
  }

  contatos.push({ nome, telefone, email });
  salvarLocalStorage();
  limparFormulario();
  atualizarTabela();
}

// Limpa os campos do formulário
function limparFormulario() {
  nomeInput.value = "";
  telefoneInput.value = "";
  emailInput.value = "";
}

// Salva no localStorage
function salvarLocalStorage() {
  localStorage.setItem("contatos", JSON.stringify(contatos));
}

// Atualiza a tabela
function atualizarTabela(lista = contatos) {
  listaContatos.innerHTML = "";
  // Ordena alfabeticamente
  lista.sort((a, b) => a.nome.localeCompare(b.nome));
  lista.forEach((c, index) => {
    listaContatos.innerHTML += `
      <tr>
        <td>${c.nome}</td>
        <td>${c.telefone}</td>
        <td>${c.email}</td>
        <td>
          <button onclick="editarContato(${index})">Editar</button>
          <button onclick="excluirContato(${index})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

// Excluir contato
function excluirContato(index) {
  if (confirm(`Remover o contato "${contatos[index].nome}"?`)) {
    contatos.splice(index, 1);
    salvarLocalStorage();
    atualizarTabela();
  }
}

// Editar contato
function editarContato(index) {
  const contato = contatos[index];
  nomeInput.value = contato.nome;
  telefoneInput.value = contato.telefone;
  emailInput.value = contato.email;
  contatos.splice(index, 1);
  salvarLocalStorage();
  atualizarTabela();
}

// Filtrar contatos por nome
function filtrarContatos() {
  const filtro = filtroNome.value.toLowerCase();
  const listaFiltrada = contatos.filter(c => c.nome.toLowerCase().includes(filtro));
  atualizarTabela(listaFiltrada);
}

// Exportar lista para JSON
function exportarJSON() {
  const dados = JSON.stringify(contatos, null, 2);
  const blob = new Blob([dados], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "contatos.json";
  a.click();
}

// Inicializa tabela
atualizarTabela();
