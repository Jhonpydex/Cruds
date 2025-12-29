
const alunoInput = document.getElementById("aluno");
const disciplinaInput = document.getElementById("disciplina");
const notaInput = document.getElementById("nota");
const listaNotas = document.getElementById("listaNotas");
const filtroAluno = document.getElementById("filtroAluno");
const mediaSpan = document.getElementById("mediaNotas");

let notas = JSON.parse(localStorage.getItem("notas")) || [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarNota);
filtroAluno.addEventListener("input", filtrarPorAluno);

function cadastrarNota() {
  const aluno = alunoInput.value.trim();
  const disciplina = disciplinaInput.value.trim();
  const nota = parseFloat(notaInput.value);

  if (!aluno || !disciplina || isNaN(nota)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  notas.push({ aluno, disciplina, nota });
  salvarLocalStorage();
  limparFormulario();
  atualizarCards();
}

function limparFormulario() {
  alunoInput.value = "";
  disciplinaInput.value = "";
  notaInput.value = "";
}

function salvarLocalStorage() {
  localStorage.setItem("notas", JSON.stringify(notas));
}

function atualizarCards(lista = notas) {
  listaNotas.innerHTML = "";
  lista.forEach((n, index) => {
    const corClasse = n.nota < 6 ? "background:#ffcccc; color:#b30000;" : "background:#ccffcc; color:#006600;";
    listaNotas.innerHTML += `
      <div style="border:1px solid #ccc; padding:10px; border-radius:8px; background:#fff;">
        <h3>${n.aluno}</h3>
        <p><strong>Disciplina:</strong> ${n.disciplina}</p>
        <p style="${corClasse} padding:5px; border-radius:4px;"><strong>Nota:</strong> ${n.nota.toFixed(1)}</p>
        <button onclick="editarNota(${index})">Editar</button>
        <button onclick="excluirNota(${index})">Excluir</button>
      </div>
    `;
  });
  calcularMedia();
}

function calcularMedia() {
  if (notas.length === 0) {
    mediaSpan.textContent = "0";
    return;
  }
  const soma = notas.reduce((acc, n) => acc + n.nota, 0);
  const media = soma / notas.length;
  mediaSpan.textContent = media.toFixed(2);
}

function excluirNota(index) {
  if (confirm(`Remover a nota de "${notas[index].aluno}"?`)) {
    notas.splice(index, 1);
    salvarLocalStorage();
    atualizarCards();
  }
}

function editarNota(index) {
  const notaObj = notas[index];
  alunoInput.value = notaObj.aluno;
  disciplinaInput.value = notaObj.disciplina;
  notaInput.value = notaObj.nota;
  notas.splice(index, 1);
  salvarLocalStorage();
  atualizarCards();
}

function filtrarPorAluno() {
  const filtro = filtroAluno.value.toLowerCase();
  const listaFiltrada = notas.filter((n) => n.aluno.toLowerCase().includes(filtro));
  atualizarCards(listaFiltrada);
}

// Inicializa cards
atualizarCards();
