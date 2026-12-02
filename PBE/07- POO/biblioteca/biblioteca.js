const STATUS_EXEMPLAR = Object.freeze({
  DISPONIVEL: "Disponível",
  EMPRESTADO: "Emprestado",
});

function exigirTexto(valor, campo) {
  if (typeof valor !== "string" || valor.trim() === "") {
    throw new Error(`${campo} é obrigatório.`);
  }
  return valor.trim();
}

function exigirPrazo(dias) {
  if (!Number.isInteger(dias) || dias <= 0) {
    throw new Error("O prazo deve ser um número inteiro maior que zero.");
  }
}

class Usuario {
  constructor(id, nome, email) {
    this.id = exigirTexto(id, "Identificador");
    this.nome = exigirTexto(nome, "Nome");
    this.email = exigirTexto(email, "E-mail");
  }
}

class Leitor extends Usuario {
  constructor(id, nome, email, matricula) {
    super(id, nome, email);
    this.matricula = exigirTexto(matricula, "Matrícula");
  }
}

class Bibliotecario extends Usuario {
  constructor(id, nome, email, registroFuncional) {
    super(id, nome, email);
    this.registroFuncional = exigirTexto(
      registroFuncional,
      "Registro funcional",
    );
  }
}

class Livro {
  constructor(isbn, titulo, editora, genero) {
    this.isbn = exigirTexto(isbn, "ISBN");
    this.titulo = exigirTexto(titulo, "Título");
    this.editora = exigirTexto(editora, "Editora");
    this.genero = exigirTexto(genero, "Gênero");
    this.exemplares = [];
  }

  adicionarExemplar(exemplar) {
    if (!(exemplar instanceof Exemplar)) {
      throw new Error("O exemplar informado é inválido.");
    }
    this.exemplares.push(exemplar);
    return exemplar;
  }
}

class Exemplar {
  constructor(codigo, livro) {
    this.codigo = exigirTexto(codigo, "Código do exemplar");
    this.livro = livro;
    this.status = STATUS_EXEMPLAR.DISPONIVEL;
  }
}

class Emprestimo {
  constructor(leitor, exemplar, prazoDias = 14) {
    exigirPrazo(prazoDias);
    this.leitor = leitor;
    this.exemplar = exemplar;
    this.dataEmprestimo = new Date();
    this.dataPrevistaDevolucao = this.calcularNovaData(prazoDias);
    this.dataDevolucao = null;
  }

  get ativo() {
    return this.dataDevolucao === null;
  }

  calcularNovaData(dias) {
    const data = new Date();
    data.setDate(data.getDate() + dias);
    return data;
  }

  renovar(prazoDias = 14) {
    if (!this.ativo) {
      throw new Error("Não é possível renovar um empréstimo encerrado.");
    }
    exigirPrazo(prazoDias);

    const hoje = new Date();
    const base = this.dataPrevistaDevolucao > hoje
      ? this.dataPrevistaDevolucao
      : hoje;
    this.dataPrevistaDevolucao = new Date(base);
    this.dataPrevistaDevolucao.setDate(
      this.dataPrevistaDevolucao.getDate() + prazoDias,
    );
    return this;
  }
}

class Biblioteca {
  constructor() {
    this.usuarios = new Map();
    this.livros = new Map();
    this.exemplares = new Map();
    this.emprestimos = [];
  }

  cadastrarUsuario(usuario) {
    if (!(usuario instanceof Leitor) && !(usuario instanceof Bibliotecario)) {
      throw new Error("Cadastre um leitor ou bibliotecário.");
    }
    if (this.usuarios.has(usuario.id)) {
      throw new Error(`Já existe um usuário com o identificador ${usuario.id}.`);
    }
    this.usuarios.set(usuario.id, usuario);
    return usuario;
  }

  cadastrarLivro(bibliotecario, livro) {
    this.exigirBibliotecario(bibliotecario);
    if (!(livro instanceof Livro)) {
      throw new Error("O livro informado é inválido.");
    }
    if (this.livros.has(livro.isbn)) {
      throw new Error(`Já existe um livro com o ISBN ${livro.isbn}.`);
    }
    this.livros.set(livro.isbn, livro);
    return livro;
  }

  cadastrarExemplar(bibliotecario, isbn, codigo) {
    this.exigirBibliotecario(bibliotecario);
    const isbnNormalizado = exigirTexto(isbn, "ISBN");
    const codigoNormalizado = exigirTexto(codigo, "Código do exemplar");
    const livro = this.livros.get(isbnNormalizado);
    if (!livro) {
      throw new Error(`Livro com ISBN ${isbnNormalizado} não encontrado.`);
    }
    if (this.exemplares.has(codigoNormalizado)) {
      throw new Error(`Já existe um exemplar com o código ${codigoNormalizado}.`);
    }

    const exemplar = livro.adicionarExemplar(
      new Exemplar(codigoNormalizado, livro),
    );
    this.exemplares.set(exemplar.codigo, exemplar);
    return exemplar;
  }

  realizarEmprestimo(leitor, codigoExemplar, prazoDias = 14) {
    this.exigirLeitor(leitor);
    const codigoNormalizado = exigirTexto(
      codigoExemplar,
      "Código do exemplar",
    );
    const exemplar = this.exemplares.get(codigoNormalizado);
    if (!exemplar) {
      throw new Error(`Exemplar ${codigoNormalizado} não encontrado.`);
    }
    if (exemplar.status !== STATUS_EXEMPLAR.DISPONIVEL) {
      throw new Error(`O exemplar ${codigoNormalizado} não está disponível.`);
    }

    const emprestimo = new Emprestimo(leitor, exemplar, prazoDias);
    exemplar.status = STATUS_EXEMPLAR.EMPRESTADO;
    this.emprestimos.push(emprestimo);
    return emprestimo;
  }

  devolverExemplar(leitor, codigoExemplar) {
    this.exigirLeitor(leitor);
    const codigoNormalizado = exigirTexto(
      codigoExemplar,
      "Código do exemplar",
    );
    const emprestimo = this.emprestimos.find(
      (item) =>
        item.leitor === leitor &&
        item.exemplar.codigo === codigoNormalizado &&
        item.ativo,
    );
    if (!emprestimo) {
      throw new Error("Não há empréstimo ativo desse exemplar para este leitor.");
    }

    emprestimo.dataDevolucao = new Date();
    emprestimo.exemplar.status = STATUS_EXEMPLAR.DISPONIVEL;
    return emprestimo;
  }

  renovarEmprestimo(leitor, codigoExemplar, prazoDias = 14) {
    this.exigirLeitor(leitor);
    const codigoNormalizado = exigirTexto(
      codigoExemplar,
      "Código do exemplar",
    );
    const emprestimo = this.emprestimos.find(
      (item) =>
        item.leitor === leitor &&
        item.exemplar.codigo === codigoNormalizado &&
        item.ativo,
    );
    if (!emprestimo) {
      throw new Error("Não há empréstimo ativo desse exemplar para este leitor.");
    }
    return emprestimo.renovar(prazoDias);
  }

  consultarHistoricoLeitor(leitor) {
    this.exigirLeitor(leitor);
    return this.emprestimos.filter((item) => item.leitor === leitor);
  }

  consultarEmprestimosUsuario(bibliotecario, idUsuario) {
    this.exigirBibliotecario(bibliotecario);
    const usuario = this.usuarios.get(idUsuario);
    if (!usuario) {
      throw new Error(`Usuário ${idUsuario} não encontrado.`);
    }
    return this.emprestimos.filter((item) => item.leitor.id === idUsuario);
  }

  obterUsuario(id) {
    return this.usuarios.get(id);
  }

  listarCatalogo() {
    return [...this.livros.values()];
  }

  exigirBibliotecario(usuario) {
    if (
      !(usuario instanceof Bibliotecario) ||
      this.usuarios.get(usuario.id) !== usuario
    ) {
      throw new Error("Operação permitida somente a um bibliotecário cadastrado.");
    }
  }

  exigirLeitor(usuario) {
    if (!(usuario instanceof Leitor) || this.usuarios.get(usuario.id) !== usuario) {
      throw new Error("Operação permitida somente a um leitor cadastrado.");
    }
  }
}

module.exports = {
  Bibliotecario,
  Biblioteca,
  Emprestimo,
  Exemplar,
  Leitor,
  Livro,
  STATUS_EXEMPLAR,
  Usuario,
};
