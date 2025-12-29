let lista = JSON.parse(localStorage.getItem("tarefas")) || [];

function adicionar() {
  const tarefa = document.getElementById("tarefa").value.trim();
  if (!tarefa) {
    alert("Informe uma tarefa");
    return;
  }
  const agora = new Date();
  const data = agora.toLocaleDateString();
  const hora = agora.toLocaleTimeString();
  lista.push({ tarefa, data, hora, concluida: false });
  salvar();
  listar();
  limparCampos();
}

function listar() {
  let tabela = `
    <table>
      <tr>
        <th>#</th>
        <th>Tarefa</th>
        <th>Data</th>
        <th>Hora</th>
        <th>Ações</th>
      </tr>
  `;
  lista.forEach((item, i) => {
    tabela += `
      <tr>
        <td>${i + 1}</td>
        <td style="text-decoration:${
          item.concluida ? "line-through" : "none"
        }">${item.tarefa}</td>
        <td>${item.data}</td>
        <td>${item.hora}</td>
        <td>
          <button onclick="editar(${i})">✏</button>
          <button onclick="excluir(${i})">🗑</button>
          <button onclick="concluir(${i})">${
      item.concluida ? "↩" : "✅"
    }</button>
        </td>
      </tr>
    `;
  });
  tabela += "</table>";
  document.getElementById("lista").innerHTML = tabela;
}

function editar(i) {
  const novaTarefa = prompt("Alterar tarefa:", lista[i].tarefa);
  if (novaTarefa) {
    lista[i].tarefa = novaTarefa;
    salvar();
    listar();
  }
}

function excluir(i) {
  if (confirm(`Remover a tarefa "${lista[i].tarefa}"?`)) {
    lista.splice(i, 1);
    salvar();
    listar();
  }
}

function concluir(i) {
  lista[i].concluida = !lista[i].concluida;
  salvar();
  listar();
}

function limparCampos() {
  document.getElementById("tarefa").value = "";
}

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(lista));
}

// Inicializa
listar();
