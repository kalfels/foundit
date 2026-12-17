# Etapa 08: detalhe, WhatsApp e compartilhar

## Objetivo
Criar a tela de detalhe com foto, local e mapa pequeno, o botão "É meu!" / "Eu achei!" que abre o WhatsApp e o botão compartilhar.

## Branch
`feature/mural`.

## Referência
Guia: "A tela de detalhe", "As funções do WhatsApp". PDF: RF03, RF04, critério 6.

## Tarefas
- [x] Criar `utils/whatsapp.ts` com `montarMensagem(item)` e `montarLinkWhatsApp(item)`, funções puras
- [x] A mensagem segue o RF04: `Oi, {nomeContato}! Vi no FoundIt! que você encontrou "{titulo}". Acho que é meu!` (para PERDIDO: `Oi, {nomeContato}! Vi no FoundIt! que você perdeu "{titulo}". Eu achei!`, aprovado pelo usuário)
- [x] O link é `https://wa.me/55{whatsapp}?text={mensagem codificada}`
- [x] Criar `app/item/[id].tsx`: pegar o `id` com `useLocalSearchParams`, procurar o item no Context
- [x] Item inexistente mostra um `Aviso`
- [x] Mostrar foto grande (ou ícone), selo, título, descrição, categoria, local, data e publicador
- [x] Botão "É meu!" para ACHADO e "Eu achei!" para PERDIDO, usando `Linking.openURL`
- [x] Botão "Compartilhar" com a API `Share`
- [x] Itens resolvidos não mostram o botão do WhatsApp
- [x] Antes de abrir o link, tratar erro com `try/catch` e mensagem para a pessoa

## Fora do escopo
- Botões do dono (etapa 14).
- Mapa do detalhe (etapa 09).

## Critério de pronto
- [x] No celular, o WhatsApp abre com a mensagem pronta
- [x] O texto do botão muda conforme o tipo
- [x] Compartilhar abre a janela do sistema
- [x] Item resolvido não mostra o botão do WhatsApp

## Commit
`feat: abre whatsapp com mensagem pronta no detalhe`
