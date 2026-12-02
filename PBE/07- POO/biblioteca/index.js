const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");
const {
  Bibliotecario,
  Biblioteca,
  Leitor,
  Livro,
} = require("./biblioteca");

const biblioteca = new Biblioteca();
const terminal = readline.createInterface({ input: stdin, output: stdout });

async function perguntar(texto) {
  return (await terminal.question(texto)).trim();
}

function formatarData(data) {
  return data.toLocaleDateString("pt-BR");
}

async function cadastrarUsuario() {
  const tipo = await perguntar("Tipo (1 - leitor, 2 - bibliotecário): ");
  const id = await perguntar("Identificador: ");
  const nome = await perguntar("Nome: ");
  const email = await perguntar("E-mail: ");

  if (tipo === "1") {
    const matricula = await perguntar("Matrícula: ");
    biblioteca.cadastrarUsuario(new Leitor(id, nome, email, matricula));
  } else if (tipo === "2") {
    const registro = await perguntar("Registro funcional: ");
    biblioteca.cadastrarUsuario(
      new Bibliotecario(id, nome, email, registro),
    );
  } else {
    throw new Error("Tipo de usuário inválido.");
  }
  console.log("Usuário cadastrado.");
}

async function cadastrarLivro() {
  const idBibliotecario = await perguntar("ID do bibliotecário: ");
  const bibliotecario = biblioteca.obterUsuario(idBibliotecario);
  const isbn = await perguntar("ISBN: ");
  const titulo = await perguntar("Título: ");
  const editora = await perguntar("Editora: ");
  const genero = await perguntar("Gênero: ");
  biblioteca.cadastrarLivro(
    bibliotecario,
    new Livro(isbn, titulo, editora, genero),
  );
  console.log("Livro cadastrado.");
}

async function cadastrarExemplar() {
  const idBibliotecario = await perguntar("ID do bibliotecário: ");
  const isbn = await perguntar("ISBN do livro: ");
  const codigo = await perguntar("Código do exemplar: ");
  biblioteca.cadastrarExemplar(
    biblioteca.obterUsuario(idBibliotecario),
    isbn,
    codigo,
  );
  console.log("Exemplar cadastrado.");
}

async function emprestar() {
  const idLeitor = await perguntar("ID do leitor: ");
  const codigo = await perguntar("Código do exemplar: ");
  const emprestimo = biblioteca.realizarEmprestimo(
    biblioteca.obterUsuario(idLeitor),
    codigo,
  );
  console.log(
    `Empréstimo registrado. Devolução prevista: ${formatarData(emprestimo.dataPrevistaDevolucao)}.`,
  );
}

async function devolver() {
  const idLeitor = await perguntar("ID do leitor: ");
  const codigo = await perguntar("Código do exemplar: ");
  biblioteca.devolverExemplar(biblioteca.obterUsuario(idLeitor), codigo);
  console.log("Devolução registrada.");
}

async function renovar() {
  const idLeitor = await perguntar("ID do leitor: ");
  const codigo = await perguntar("Código do exemplar: ");
  const emprestimo = biblioteca.renovarEmprestimo(
    biblioteca.obterUsuario(idLeitor),
    codigo,
  );
  console.log(
    `Empréstimo renovado. Nova data prevista: ${formatarData(emprestimo.dataPrevistaDevolucao)}.`,
  );
}

function exibirEmprestimos(emprestimos) {
  if (emprestimos.length === 0) {
    console.log("Nenhum empréstimo encontrado.");
    return;
  }
  for (const emprestimo of emprestimos) {
    console.log(
      `${emprestimo.exemplar.livro.titulo} | Exemplar: ${emprestimo.exemplar.codigo} | ` +
      `Empréstimo: ${formatarData(emprestimo.dataEmprestimo)} | ` +
      `Devolução prevista: ${formatarData(emprestimo.dataPrevistaDevolucao)} | ` +
      `Status: ${emprestimo.ativo ? "Ativo" : `Devolvido em ${formatarData(emprestimo.dataDevolucao)}`}`,
    );
  }
}

async function consultarHistorico() {
  const idLeitor = await perguntar("ID do leitor: ");
  exibirEmprestimos(
    biblioteca.consultarHistoricoLeitor(biblioteca.obterUsuario(idLeitor)),
  );
}

async function consultarEmprestimosUsuario() {
  const idBibliotecario = await perguntar("ID do bibliotecário: ");
  const idUsuario = await perguntar("ID do usuário: ");
  exibirEmprestimos(
    biblioteca.consultarEmprestimosUsuario(
      biblioteca.obterUsuario(idBibliotecario),
      idUsuario,
    ),
  );
}

function listarCatalogo() {
  const livros = biblioteca.listarCatalogo();
  if (livros.length === 0) {
    console.log("O acervo ainda não possui livros.");
    return;
  }
  for (const livro of livros) {
    console.log(
      `\n${livro.titulo} | ISBN: ${livro.isbn} | ${livro.editora} | ${livro.genero}`,
    );
    if (livro.exemplares.length === 0) {
      console.log("  Sem exemplares cadastrados.");
    }
    for (const exemplar of livro.exemplares) {
      console.log(`  ${exemplar.codigo} - ${exemplar.status}`);
    }
  }
}

const opcoes = new Map([
  ["1", cadastrarUsuario],
  ["2", cadastrarLivro],
  ["3", cadastrarExemplar],
  ["4", emprestar],
  ["5", devolver],
  ["6", renovar],
  ["7", consultarHistorico],
  ["8", consultarEmprestimosUsuario],
  ["9", listarCatalogo],
]);

async function iniciar() {
  console.log("=== Sistema de Biblioteca Escolar ===");
  try {
    while (true) {
      console.log(
        "\n1. Cadastrar usuário\n2. Cadastrar livro\n3. Cadastrar exemplar\n" +
        "4. Realizar empréstimo\n5. Registrar devolução\n6. Renovar empréstimo\n" +
        "7. Consultar histórico do leitor\n8. Consultar empréstimos (bibliotecário)\n" +
        "9. Listar acervo\n0. Sair",
      );
      const opcao = await perguntar("Escolha uma opção: ");
      if (opcao === "0") break;
      const executar = opcoes.get(opcao);
      if (!executar) {
        console.log("Opção inválida.");
        continue;
      }
      try {
        await executar();
      } catch (erro) {
        console.log(`Erro: ${erro.message}`);
      }
    }
  } finally {
    terminal.close();
  }
}

if (require.main === module) {
  iniciar().catch((erro) => {
    console.error("Falha ao iniciar o sistema:", erro);
    process.exitCode = 1;
  });
}
