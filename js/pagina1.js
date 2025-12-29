const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const idadeInput = document.getElementById("idade");
const listaUsuarios = document.getElementById("listaUsuarios");
const msgErro = document.createElement("p"); // Elemento para mensagens
msgErro.style.color = "red";
document.body.insertBefore(msgErro, document.querySelector("table"));

let usuarios = [];

document
  .getElementById("btnCadastrar")
  .addEventListener("click", cadastrarUsuario);

function cadastrarUsuario() {
  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();
  const idade = parseInt(idadeInput.value.trim());

  // Limpa mensagem anterior
  msgErro.textContent = "";

  // Validações

  if (!/^[A-Za-zÀ-ÿ\s'-]{3,}$/.test(nome)) {
    msgErro.textContent = "Nome inválido: mínimo 3 letras, sem números.";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msgErro.textContent = "Email inválido: deve conter @ e um domínio válido.";
    return;
  }

  if (isNaN(idade) || idade < 18) {
    msgErro.textContent =
      "Idade inválida: deve ser um número e no mínimo 18 anos.";
    return;
  }

  // Se passou nas validações, cadastra
  usuarios.push({ nome, email, idade });
  limparFormulario();
  atualizarTabela();
}

function limparFormulario() {
  nomeInput.value = "";
  emailInput.value = "";
  idadeInput.value = "";
}

function atualizarTabela() {
  listaUsuarios.innerHTML = "";
  usuarios.forEach((u, index) => {
    listaUsuarios.innerHTML += `
      <tr>
        <td>${u.nome}</td>
        <td>${u.email}</td>
        <td>${u.idade}</td>
        <td>
          <button onclick="editarUsuario(${index})">Editar</button>
          <button onclick="excluirUsuario(${index})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function excluirUsuario(index) {
  if (confirm(`Remover o usuário "${usuarios[index].nome}"?`)) {
    usuarios.splice(index, 1);
    atualizarTabela();
  }
}

function editarUsuario(index) {
  const usuario = usuarios[index];
  nomeInput.value = usuario.nome;
  emailInput.value = usuario.email;
  idadeInput.value = usuario.idade;
  usuarios.splice(index, 1);
}
