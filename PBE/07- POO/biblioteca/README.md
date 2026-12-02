# Sistema de Biblioteca Escolar

Aplicação de linha de comando em JavaScript, com classes e herança para
gerenciar livros, exemplares, leitores, bibliotecários e empréstimos.

## Requisitos

- Node.js 18 ou superior.

## Executar

No terminal, entre nesta pasta e rode:

```bash
npm start
```

Cadastre primeiro um bibliotecário pela opção 1. O sistema solicita o
identificador desse bibliotecário para cadastrar livros e exemplares. Cadastre
também leitores antes de registrar empréstimos.

Os dados ficam em memória e são perdidos ao encerrar o programa; persistência
em arquivo ou banco de dados não faz parte desta versão inicial.

## Funcionalidades

- Cadastro de livros com ISBN, título, editora e gênero.
- Cadastro de vários exemplares por livro, com código e status individual.
- Cadastro de leitores e bibliotecários com identificador, nome e e-mail.
- Empréstimos, devoluções e renovações com prazo padrão de 14 dias.
- Histórico do leitor e consulta administrativa dos empréstimos de um usuário.
- Controle de permissões para operações administrativas.

## Testes

```bash
npm test
```
