# Etapa 04: Context dos itens

## Objetivo
Guardar a lista de itens em um Context, para que mural, mapa, perfil e detalhe usem os mesmos dados.

## Branch
`feature/mural`.

## Referência
Guia: "Um Context para os itens". PDF: requisitos técnicos (Context API), RF02.

## Tarefas
- [x] Criar `contexts/ItensContext.tsx` com `itens`, `carregando`, `erro` e `carregarItens()`
- [x] Criar o hook `useItens()` no mesmo arquivo, que lança erro se usado fora do Provider
- [x] Usar `useState` e `useEffect` para carregar os itens ao montar o Provider
- [x] Chamar `listarItens()` do `services/itens.ts` dentro do `try/catch`
- [x] Envolver a pilha com o `ItensProvider` em `app/_layout.tsx`

## Fora do escopo
- Publicar, resolver e apagar (etapas 13 e 14).
- Cache offline (etapa 17).

## Critério de pronto
- [x] `useItens()` devolve os itens da API
- [x] Em caso de erro, `erro` recebe uma mensagem para a pessoa
- [x] `npx tsc --noEmit` sem erros

## Commit
`feat: adiciona context dos itens`
