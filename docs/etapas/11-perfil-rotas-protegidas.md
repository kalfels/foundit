# Etapa 11: perfil e rotas protegidas

## Objetivo
Proteger a tela de publicar, mostrar o perfil com "Meus anúncios" e o botão Sair.

## Branch
`feature/publicar`.

## Referência
Guia: "Proteger as rotas com Stack.Protected", "A aba Perfil", "Testar o fluxo completo". PDF: RF01, RF06, critério 4 e 9.

## Tarefas
- [ ] Separar a pilha em um componente `Rotas` que usa `useAuth()` (o `useAuth` só funciona dentro do Provider)
- [ ] Usar `Stack.Protected` para `novo` (só logado) e `login` (só não logado), conforme a documentação da versão instalada do Expo Router
- [ ] No botão "+ Publicar" do mural: `router.push(usuario ? '/novo' : '/login')`
- [ ] Criar a aba Perfil: sem login, um `Aviso` convidando a entrar e botão "Entrar"
- [ ] Com login: "Olá, {nome}", lista "Meus anúncios" (itens com `usuarioId === usuario.id`) usando `CartaoItem`, e botão "Sair"
- [ ] Usar `ListHeaderComponent`, `ListEmptyComponent` e `ListFooterComponent` na lista de anúncios

## Fora do escopo
- Publicar de fato (etapas 12 e 13).

## Critério de pronto
- [ ] Sem login, "+ Publicar" leva ao login
- [ ] Com login, "+ Publicar" abre a tela de publicar
- [ ] Perfil mostra só os itens da pessoa logada
- [ ] Sair volta ao convite

## Commit
`feat: perfil com meus anuncios, sair e rotas protegidas`
