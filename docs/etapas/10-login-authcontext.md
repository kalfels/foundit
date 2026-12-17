# Etapa 10: login, AuthContext e SecureStore

## Objetivo
Permitir login com e-mail e senha (login "de mentirinha" no json-server), guardar a sessão no cofre do aparelho e manter a pessoa logada ao reabrir o app.

## Branch
`feature/publicar` (sai da `develop`, já com a `feature/mural` mesclada).

## Referência
Guia: "Instalar e configurar" (SecureStore), "O AuthContext", "A tela de login", "Testar o fluxo completo". PDF: RF06, critério 9.

## Tarefas
- [ ] Criar a branch `feature/publicar` a partir da `develop`
- [ ] Instalar `expo-secure-store` com `npx expo install expo-secure-store`
- [ ] Criar `services/sessao.ts` com salvar, ler e apagar a sessão no SecureStore
- [ ] Criar `services/auth.ts` com `entrarComEmailSenha(email, senha)` usando `GET /usuarios?email=...`
- [ ] Criar `contexts/AuthContext.tsx` com `usuario`, `entrar(email, senha)`, `sair()`, e leitura da sessão ao abrir o app
- [ ] Criar o hook `useAuth()`, que lança erro fora do Provider
- [ ] Envolver a pilha com `AuthProvider` em `app/_layout.tsx`
- [ ] Criar `app/login.tsx` com e-mail (`keyboardType="email-address"`, `autoCapitalize="none"`) e senha (`secureTextEntry`)
- [ ] Validar campos vazios e mostrar erro; senha errada mostra mensagem
- [ ] Tratar a falha da API no `try/catch`

## Fora do escopo
- Proteção de rotas com `Stack.Protected` (etapa 11).
- Perfil (etapa 11).

## Critério de pronto
- [ ] `ana@foundit.app` / `123456` faz login
- [ ] Senha errada mostra erro
- [ ] Fechar e abrir o app mantém a pessoa logada
- [ ] Sair remove a sessão

## Commit
`feat: login com authcontext e secure store`
