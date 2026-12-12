# Fitplan — Frontend

[![CI](https://github.com/galvao0/fitplan-app-test-api/actions/workflows/ci.yml/badge.svg)](https://github.com/galvao0/fitplan-app-test-api/actions/workflows/ci.yml)

Frontend do **Fitplan**, um app para acompanhar treinos e exercícios. Ele consome a API do
Fitplan e oferece um painel com os treinos recentes, a gestão de treinos (com os exercícios de
cada treino) e o cadastro de exercícios.

> **Sobre o nome:** o nome do repositório (`fitplan-app-test-api`) é histórico. O projeto é o
> frontend do Fitplan — o nome do pacote é `fitplan-frontend` e o deploy no Cloudflare usa o
> nome `fitplan-app-test-api` (veja `wrangler.jsonc`). Não renomeamos esses identificadores
> neste repositório para não quebrar o deploy.

## Funcionalidades

- **Dashboard** (`/`): total de treinos e exercícios, e os 5 treinos mais recentes.
- **Treinos** (`/workouts`): listar, criar, editar e excluir treinos, com imagem de capa.
- **Detalhes do treino** (`/workouts/:id`): ver os exercícios do treino, adicionar exercícios
  existentes, editar o treino, excluir o treino e ver o total de séries e repetições.
- **Exercícios** (`/exercises`): listar (com busca por nome), criar, editar e excluir
  exercícios, com peso, repetições e séries.
- Interface em português, com estados de carregamento, estados vazios, confirmação antes de
  excluir e notificações (toast) de sucesso e erro.

## Stack

- [Angular](https://angular.dev/) 22 (componentes standalone, signals e lazy loading de rotas)
- [TypeScript](https://www.typescriptlang.org/) 6
- [RxJS](https://rxjs.dev/) 7
- [Vitest](https://vitest.dev/) para testes unitários
- [Prettier](https://prettier.io/) para formatação
- [Cloudflare Pages](https://pages.cloudflare.com/) para o deploy (configuração em
  `wrangler.jsonc`)

## Pré-requisitos

- Node.js 22 (veja `.nvmrc`)
- npm 11 (gerenciado pelo campo `packageManager` do `package.json`)

## Como rodar

```bash
npm ci
npm start
```

O app fica disponível em `http://localhost:4200/`. Ele recarrega automaticamente quando você
altera os arquivos em `src/`.

## Scripts

| Comando                | O que faz                                          |
| ---------------------- | -------------------------------------------------- |
| `npm start`            | Sobe o servidor de desenvolvimento                 |
| `npm run build`        | Gera o build de produção em `dist/`                |
| `npm run watch`        | Build em modo desenvolvimento, observando mudanças |
| `npm test`             | Roda os testes unitários (Vitest) em modo watch    |
| `npm run test:ci`      | Roda os testes uma única vez, como no CI           |
| `npm run typecheck`    | Verifica os tipos com `tsc --noEmit`               |
| `npm run format`       | Formata o código com o Prettier                    |
| `npm run format:check` | Verifica se o código está formatado (usado no CI)  |

## Configuração da API

A URL base da API fica em `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'https://api.fitplan.axoraen.com/api/v1',
};
```

O build de produção usa `src/environments/environment.prod.ts`, com `production: true` e a
mesma URL da API. A troca é feita por `fileReplacements` no `angular.json`, então não é
preciso editar o código para trocar de ambiente — só o arquivo de ambiente correspondente.

Os serviços em `src/app/core/services/` usam essa URL base:

- `WorkoutService`: `/workouts` e `/workout` (inclui vincular exercício ao treino)
- `ExerciseService`: `/exercises` e `/exercise`

## Estrutura do projeto

```
src/
├── app/
│   ├── app.config.ts      # providers (router + HttpClient)
│   ├── app.routes.ts      # rotas com lazy loading
│   ├── core/
│   │   ├── models/        # Exercise, Workout e ApiResponse
│   │   ├── services/      # WorkoutService, ExerciseService e ToastService
│   │   └── utils/         # validadores de formulário e leitura de erros HTTP
│   ├── pages/
│   │   ├── dashboard/     # painel inicial
│   │   ├── workouts/      # lista, detalhes e formulário de treino
│   │   └── exercises/     # lista e formulário de exercício
│   ├── shared/
│   │   ├── components/    # header, modal, toast, loading, empty-state, etc.
│   │   └── pipes/         # pipe de plural
│   └── template/
│       └── shell/         # layout base (header + tab bar)
├── environments/          # environment.ts (dev) e environment.prod.ts (prod)
├── index.html
├── main.ts
└── styles.scss
```

## Deploy

O deploy é feito no Cloudflare Pages. O `wrangler.jsonc` aponta para o diretório gerado pelo
build (`dist/fitplan-frontend/browser`) e trata as rotas como uma single-page application
(`not_found_handling: "single-page-application"`), para que as rotas do Angular funcionem
ao recarregar a página.

## Contribuindo

Veja o [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
