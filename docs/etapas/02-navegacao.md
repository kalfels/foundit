# Etapa 02: navegação com Expo Router

## Objetivo
Montar as 3 abas, a pilha e as telas vazias. Este é o esqueleto de navegação do app.

## Branch
`feature/navegacao` (sai da `develop`). Ao fim, merge na `develop`.

## Referência
Guia: "Instalar o Expo Router", "Ajustar o package.json e o app.json", "Criar as pastas", "O layout das abas", "As telas vazias", "A pilha".
PDF: RF01, seção 5.2, mapa de rotas.

## Tarefas
- [ ] Criar a branch `feature/navegacao` a partir da `develop`
- [ ] Instalar o Expo Router e as dependências indicadas no guia (`npx expo install ...`)
- [ ] No `package.json`, trocar `main` para `expo-router/entry`
- [ ] No `app.json`, dentro de `expo`, adicionar `"scheme": "foundit"`
- [ ] Apagar `App.tsx` e `index.ts` da raiz
- [ ] Criar as pastas da seção 5.2 (vazias quando não houver arquivo)
- [ ] Criar `app/_layout.tsx` com a pilha: abas, `item/[id]`, `novo` (modal), `login` (modal)
- [ ] Criar `app/(tabs)/_layout.tsx` com 3 abas (Mural, Mapa, Perfil) e ícones
- [ ] Criar `app/(tabs)/index.tsx`, `mapa.tsx` e `perfil.tsx` com um `View` e um `Text` cada
- [ ] Criar `app/item/[id].tsx` lendo o id com `useLocalSearchParams`
- [ ] Criar `app/novo.tsx` e `app/login.tsx` com um `View` e um `Text` cada
- [ ] Testar no celular e fazer o merge na `develop`

## Fora do escopo
- `Stack.Protected` (vem na etapa 11).
- Tema e cores (etapa 05).
- Dados da API.

## Critério de pronto
- [ ] Aparecem 3 abas com ícones
- [ ] `/item/7` abre o detalhe com a seta de voltar
- [ ] `novo` e `login` abrem por cima, como modal
- [ ] Nenhum erro "No routes found"

## Commits
- `feat: cria abas do mural, mapa e perfil e rotas do detalhe, login e publicar`
- Após o merge na `develop`: nenhum commit extra
