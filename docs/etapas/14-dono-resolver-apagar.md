# Etapa 14: ações do dono (resolver e apagar)

## Objetivo
Só quem publicou pode marcar o item como resolvido ou apagar o anúncio.

## Branch
`feature/publicar`. Ao fim: merge na `develop`.

## Referência
Guia: "PATCH e DELETE no serviço", "As ações no Context", "Os botões do dono no detalhe", "Testar com dois usuários". PDF: RF09, critério 9.

## Tarefas
- [x] Criar `atualizarStatus(id, status)` em `services/itens.ts` com `PATCH /itens/:id`
- [x] Criar `apagarItem(id)` em `services/itens.ts` com `DELETE /itens/:id`
- [x] Adicionar `marcarResolvido(id)` e `apagar(id)` no `ItensContext`, atualizando a lista
- [x] Em `app/item/[id].tsx`: `const ehDono = usuario?.id === item.usuarioId`
- [x] Mostrar o botão WhatsApp só se o item estiver aberto e a pessoa não for a dona
- [x] Para a dona: "Marcar como resolvido" (só se aberto) e "Apagar anúncio"
- [x] Apagar pede confirmação em dois toques ("Toque de novo para apagar") ou `Alert.alert`
- [x] Erros com `try/catch` e mensagem para a pessoa
- [x] Após apagar, voltar com `router.back()`

## Fora do escopo
- Permitir ações sem login.

## Critério de pronto
- [x] Item da Ana, logada como Ana: aparecem resolver e apagar, sem WhatsApp
- [x] Item do Bruno, logada como Ana: aparecem WhatsApp e compartilhar
- [x] Resolvido vai para o fim com selo RESOLVIDO
- [x] Apagado some do mural e do `db.json`
- [ ] Merge da `feature/publicar` na `develop`

## Commit
`feat: dono resolve e apaga anuncio com patch e delete`
