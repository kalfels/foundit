# Etapa 07: cartão, filtro, busca e resolvidos

## Objetivo
Criar o cartão do item, o filtro por tipo, a busca por texto e a ordenação com resolvidos no fim.

## Branch
`feature/mural`.

## Referência
Guia: "As peças do cartão: selo e foto", "O cartão do item", "A função que filtra (sem tela, sem API)", "Busca e chips no topo do mural".
PDF: RF02, seção 5.3 (categoria, foto), critério 5.

## Tarefas
- [ ] Criar `components/CartaoItem.tsx` com props `item` e `onPress`: foto ou ícone da categoria, selo PERDIDO/ACHADO, título e local
- [ ] Itens resolvidos ficam apagadinhos ou com selo RESOLVIDO
- [ ] Criar `utils/itens.ts` com `filtrarItens(itens, tipo, busca)`: função pura, sem tela e sem API
- [ ] A função filtra por tipo (exceto `'todos'`), busca no título sem diferenciar maiúsculas e coloca resolvidos no fim
- [ ] Criar chips Todos / Perdidos / Achados usando `Chip`
- [ ] Criar campo de busca com rótulo (`accessibilityLabel`)
- [ ] Usar `useMemo` (opcional, recomendado) ou filtrar direto na renderização
- [ ] Criar o botão flutuante "+ Publicar" com `accessibilityLabel`; por enquanto faz `router.push('/novo')`
- [ ] Tocar no cartão abre `/item/[id]`

## Fora do escopo
- Decidir entre login e publicar (etapa 11).
- Chamar a API para filtrar (não é permitido: o filtro roda na lista do estado).

## Critério de pronto
- [ ] Filtro Perdidos mostra só perdidos
- [ ] Busca "chave" mostra só o que tem chave no título
- [ ] Limpar a busca volta tudo
- [ ] Resolvidos aparecem no fim
- [ ] `npx tsc --noEmit` sem erros

## Commit
`feat: adiciona filtro e busca no mural`
