const test = require("node:test");
const assert = require("node:assert/strict");
const {
  Bibliotecario,
  Biblioteca,
  Leitor,
  Livro,
  STATUS_EXEMPLAR,
} = require("./biblioteca");

function criarAcervo() {
  const biblioteca = new Biblioteca();
  const bibliotecario = biblioteca.cadastrarUsuario(
    new Bibliotecario("b1", "Ana", "ana@escola.br", "RF-01"),
  );
  const leitor = biblioteca.cadastrarUsuario(
    new Leitor("l1", "Bruno", "bruno@escola.br", "MAT-01"),
  );
  biblioteca.cadastrarLivro(
    bibliotecario,
    new Livro("9780000000001", "POO com JavaScript", "Editora Escolar", "Técnico"),
  );
  biblioteca.cadastrarExemplar(bibliotecario, "9780000000001", "EX-01");
  return { biblioteca, bibliotecario, leitor };
}

test("empresta, renova, devolve e mantém o histórico do leitor", () => {
  const { biblioteca, leitor } = criarAcervo();

  const emprestimo = biblioteca.realizarEmprestimo(leitor, "EX-01");
  assert.equal(emprestimo.exemplar.status, STATUS_EXEMPLAR.EMPRESTADO);
  const dataOriginal = emprestimo.dataPrevistaDevolucao;

  biblioteca.renovarEmprestimo(leitor, "EX-01", 7);
  assert.equal(
    emprestimo.dataPrevistaDevolucao.getTime(),
    dataOriginal.getTime() + 7 * 24 * 60 * 60 * 1000,
  );

  const devolvido = biblioteca.devolverExemplar(leitor, "EX-01");
  assert.ok(devolvido.dataDevolucao instanceof Date);
  assert.equal(devolvido.exemplar.status, STATUS_EXEMPLAR.DISPONIVEL);
  assert.deepEqual(biblioteca.consultarHistoricoLeitor(leitor), [emprestimo]);
});

test("impede empréstimo de exemplar indisponível e devolução por outro leitor", () => {
  const { biblioteca, leitor } = criarAcervo();
  const outroLeitor = biblioteca.cadastrarUsuario(
    new Leitor("l2", "Carla", "carla@escola.br", "MAT-02"),
  );
  biblioteca.realizarEmprestimo(leitor, "EX-01");

  assert.throws(
    () => biblioteca.realizarEmprestimo(outroLeitor, "EX-01"),
    /não está disponível/,
  );
  assert.throws(
    () => biblioteca.devolverExemplar(outroLeitor, "EX-01"),
    /Não há empréstimo ativo/,
  );
});

test("restringe cadastro e consulta administrativa a bibliotecário cadastrado", () => {
  const { biblioteca, bibliotecario, leitor } = criarAcervo();

  assert.throws(
    () => biblioteca.cadastrarLivro(
      leitor,
      new Livro("9780000000002", "Outro Livro", "Editora", "Romance"),
    ),
    /somente a um bibliotecário/,
  );
  assert.throws(
    () => biblioteca.consultarEmprestimosUsuario(bibliotecario, "inexistente"),
    /não encontrado/,
  );
});

test("rejeita identificadores duplicados e prazo inválido", () => {
  const { biblioteca, bibliotecario, leitor } = criarAcervo();

  assert.throws(
    () => biblioteca.cadastrarUsuario(
      new Leitor("l1", "Outro Leitor", "outro@escola.br", "MAT-03"),
    ),
    /Já existe um usuário/,
  );
  assert.throws(
    () => biblioteca.cadastrarExemplar(
      bibliotecario,
      "9780000000001",
      " EX-01 ",
    ),
    /Já existe um exemplar/,
  );
  assert.throws(
    () => biblioteca.realizarEmprestimo(leitor, "EX-01", 0),
    /prazo deve ser/,
  );
  assert.equal(biblioteca.obterUsuario(bibliotecario.id), bibliotecario);
});
