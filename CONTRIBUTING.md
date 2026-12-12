# Contribuindo

Obrigado por querer contribuir com o Fitplan! Este guia resume o fluxo esperado.

## Fluxo de trabalho

1. Crie uma branch a partir da `main`, com um nome descritivo, por exemplo:
   - `feat/adicionar-filtro-de-treinos`
   - `fix/corrigir-total-de-series`
   - `chore/atualizar-dependencias`
2. Faça commits pequenos e com mensagens claras, de preferência no padrão
   Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, ...).
3. Antes de abrir o PR, rode:
   ```bash
   npm run format
   npm run typecheck
   npm run test:ci
   npm run build
   ```
4. Abra o pull request para a `main` preenchendo o modelo de PR. Descreva o que mudou e
   como testar.

## Padrões do projeto

- O código é formatado com o Prettier (2 espaços, aspas simples). Rode `npm run format`
  antes de commitar — o CI verifica a formatação.
- Componentes Angular standalone, com `signals` e lazy loading nas rotas, seguindo o
  padrão já usado em `src/app`.
- Textos da interface em português.
- Não commite arquivos gerados (`dist/`, `node_modules/`, cobertura de testes) nem
  credenciais. Eles já estão no `.gitignore`.

## Reportando problemas

Encontrou um bug ou tem uma ideia? Abra uma issue usando um dos modelos disponíveis
(bug ou sugestão de funcionalidade), com passos para reproduzir ou uma descrição clara
do comportamento esperado.
