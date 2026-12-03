# Biblioteca Harry Potter (Ionic + Angular)

Aplicativo feito em Ionic com Angular (usando NgModules) para a atividade avaliativa da Lista de Exercícios 2 (Mobile - AV2). O app consome a PotterAPI para listar os livros de Harry Potter e mostrar os detalhes de cada um ao clicar.

## O que o app faz

- Na tela inicial aparece só o título e o botão **Buscar Livros** (ele não faz requisição sozinho ao abrir).
- Quando clica no botão, mostra um loading (`ion-spinner`) e busca os livros na API.
- Depois de carregar, lista os livros mostrando o título e o ano de lançamento.
- Clicando em qualquer livro da lista, abre um card embaixo/na tela com a capa, o título e o ano. Se clicar em outro, o card atualiza.
- Se der erro na requisição ou ficar sem internet, aparece uma mensagem de aviso e o botão **Tentar novamente**.

## Tecnologias usadas

- Ionic 8
- Angular 21 (com `standalone: false`)
- TypeScript e RxJS (`HttpClient` + `Observable`)
- Vitest para os testes

## Arquivos principais (`src/app/`)

- `models/livro.ts`: interface com os dados que vêm da API
- `services/livros.service.ts`: serviço que faz o GET na PotterAPI
- `pipes/ano-publicacao.pipe.ts`: pipe para pegar só o ano da string `releaseDate`
- `components/livro-card/`: componente do card com os detalhes do livro
- `shared/shared.module.ts`: módulo compartilhado que exporta o card e o pipe
- `pages/home/`: tela principal do app

## Como rodar o projeto

Precisa ter o Node.js (v20+) e o npm instalados.

```bash
git clone https://github.com/cacodo/biblioteca-harry-potter-
cd biblioteca-harry-potter
npm install
npm start
```


---
*Nota: Ferramentas de IA foram utilizadas como auxílio na escrita de parte do código, estilização e testes durante o desenvolvimento deste trabalho.*
