# Etapa 07: cartão, filtro, busca e resolvidos

## Objetivo
Criar o cartão do item, o filtro por tipo, a busca por texto e a ordenação com resolvidos no fim.

## Branch
`feature/mural`.

## Referência
Guia: "As peças do cartão: selo e foto", "O cartão do item", "A função que filtra (sem tela, sem API)", "Busca e chips no topo do mural".
PDF: RF02, seção 5.3 (categoria, foto), critério 5.

## Tarefas
- [x] Criar `components/CartaoItem.tsx` com props `item` e `onPress`: foto ou ícone da categoria, selo PERDIDO/ACHADO, título e local
- [x] Itens resolvidos ficam apagadinhos ou com selo RESOLVIDO
- [x] Criar `utils/itens.ts` com `filtrarItens(itens, tipo, busca)`: função pura, sem tela e sem API
- [x] A função filtra por tipo (exceto `'todos'`), busca no título sem diferenciar maiúsculas e coloca resolvidos no fim
- [x] Criar chips Todos / Perdidos / Achados usando `Chip`
- [x] Criar campo de busca com rótulo (`accessibilityLabel`)
- [x] Usar `useMemo` (opcional, recomendado) ou filtrar direto na renderização
- [x] Criar o botão flutuante "+ Publicar" com `accessibilityLabel`; por enquanto faz `router.push('/novo')`
- [x] Tocar no cartão abre `/item/[id]`

## Fora do escopo
- Decidir entre login e publicar (etapa 11).
- Chamar a API para filtrar (não é permitido: o filtro roda na lista do estado).

## Critério de pronto
- [x] Filtro Perdidos mostra só perdidos
- [x] Busca "chave" mostra só o que tem chave no título
- [x] Limpar a busca volta tudo
- [x] Resolvidos aparecem no fim
- [x] `npx tsc --noEmit` sem erros

## Commit
`feat: adiciona filtro e busca no mural`
