# Etapa 06: mural com lista e estados

## Objetivo
Substituir o `index.tsx` provisório por um mural que mostra os itens da API em uma FlatList, com os 3 estados.

## Branch
`feature/mural`.

## Referência
Guia: "A tela do mural com os 3 estados", "Testar os 3 estados". PDF: RF02, critério 5.

## Tarefas
- [x] Substituir o conteúdo provisório de `app/(tabs)/index.tsx`
- [x] Usar `useItens()` para obter `itens`, `carregando`, `erro`
- [x] Mostrar indicador de carregamento enquanto `carregando`
- [x] Mostrar `Aviso` com "Tentar de novo" quando houver `erro`
- [x] Mostrar `Aviso` com mensagem de lista vazia quando não houver itens
- [x] Renderizar os itens em `FlatList` com `keyExtractor` e um placeholder de cartão (o cartão real vem na etapa 07)
- [x] Garantir que os hooks ficam antes de qualquer `return` condicional

## Fora do escopo
- Filtro, busca e cartão final (etapa 07).

## Critério de pronto
- [x] Com a API ligada: lista aparece
- [x] Com a API desligada: mensagem de erro e botão "Tentar de novo"
- [x] Com `"itens": []` no `db.json`: mensagem de vazio
- [x] `npx tsc --noEmit` sem erros

## Commit
`feat: lista itens da api no mural com flatlist`
