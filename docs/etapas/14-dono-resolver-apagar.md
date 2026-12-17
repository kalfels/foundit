# Etapa 14: ações do dono (resolver e apagar)

## Objetivo
Só quem publicou pode marcar o item como resolvido ou apagar o anúncio.

## Branch
`feature/publicar`. Ao fim: merge na `develop`.

## Referência
Guia: "PATCH e DELETE no serviço", "As ações no Context", "Os botões do dono no detalhe", "Testar com dois usuários". PDF: RF09, critério 9.

## Tarefas
- [ ] Criar `atualizarStatus(id, status)` em `services/itens.ts` com `PATCH /itens/:id`
- [ ] Criar `apagarItem(id)` em `services/itens.ts` com `DELETE /itens/:id`
- [ ] Adicionar `marcarResolvido(id)` e `apagar(id)` no `ItensContext`, atualizando a lista
- [ ] Em `app/item/[id].tsx`: `const ehDono = usuario?.id === item.usuarioId`
- [ ] Mostrar o botão WhatsApp só se o item estiver aberto e a pessoa não for a dona
- [ ] Para a dona: "Marcar como resolvido" (só se aberto) e "Apagar anúncio"
- [ ] Apagar pede confirmação em dois toques ("Toque de novo para apagar") ou `Alert.alert`
- [ ] Erros com `try/catch` e mensagem para a pessoa
- [ ] Após apagar, voltar com `router.back()`

## Fora do escopo
- Permitir ações sem login.

## Critério de pronto
- [ ] Item da Ana, logada como Ana: aparecem resolver e apagar, sem WhatsApp
- [ ] Item do Bruno, logada como Ana: aparecem WhatsApp e compartilhar
- [ ] Resolvido vai para o fim com selo RESOLVIDO
- [ ] Apagado some do mural e do `db.json`
- [ ] Merge da `feature/publicar` na `develop`

## Commit
`feat: dono resolve e apaga anuncio com patch e delete`
