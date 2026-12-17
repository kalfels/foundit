# FoundIt! - Constituição do projeto

Estas regras valem para todas as etapas. Nenhuma etapa pode contrariá-las.

## 1. Fontes de verdade (ordem de prioridade)

1. `docs/requisitos.md` (resumo fiel do PDF do professor). O PDF original vale mais que qualquer resumo.
2. Guia passo a passo: https://desenvolvedor-mobile-reactnative-t1.github.io/guia-projeto-final-foundit/
3. `docs/etapas/NN-*.md`: a etapa atual, que define o que fazer agora.

Se o guia e o PDF divergirem, siga o PDF e avise.

## 2. Stack obrigatória

- Expo + React Native + TypeScript
- Expo Router (abas, pilha, rota dinâmica, modal, Stack.Protected)
- Axios + json-server (API em `db.json`)
- React Hook Form + Zod
- Context API (AuthContext e ItensContext)
- expo-secure-store, expo-camera, expo-location, react-native-maps, expo-sqlite, Linking e Share
- Jest + jest-expo + React Native Testing Library

## 3. Proibido

- NativeWind, Tailwind ou qualquer outra biblioteca de estilo além de `StyleSheet`.
- Instalar bibliotecas fora da lista acima sem perguntar antes.
- Usar template pronto de app sem adaptar.
- Chamar Axios diretamente nas telas. Telas usam apenas funções de `services/`.
- Hardcode de URL da API. Ela fica em `.env` (`EXPO_PUBLIC_API_URL`).
- Versionar `.env`, `node_modules` ou arquivos de outras etapas. Confirme no `.gitignore` antes do primeiro commit.
- Criar funcionalidade que não pertence à etapa atual.
- Commit direto na `main` ou na `develop` durante o desenvolvimento.

## 4. Estilo e tema

- Somente `StyleSheet`.
- Cores, raio e espaçamento vêm de `theme.ts` (raiz do projeto). Não escreva `'#...'` dentro de componente ou tela.
- Visual com identidade própria, mas com perdido e achado bem diferentes e texto legível sobre as cores principais.

## 5. Estrutura de pastas (PDF, seção 5.2)

```
app/            telas (Expo Router)
  _layout.tsx
  (tabs)/       _layout.tsx, index.tsx (Mural), mapa.tsx, perfil.tsx
  item/[id].tsx
  novo.tsx
  login.tsx
components/     CartaoItem, Chip, CampoTexto, BotaoAcao, Aviso...
contexts/       AuthContext, ItensContext
hooks/          useLocalizacao
schemas/        item.ts (Zod)
services/       api.ts, itens.ts, auth.ts, sessao.ts, cache.ts
types/          index.ts
utils/          funções puras (filtro, link do WhatsApp...)
__tests__/      testes
theme.ts        tema (raiz)
db.json         dados da API (raiz)
.env            EXPO_PUBLIC_API_URL (não versionar)
README.md
```

## 6. Código

- Nomes que explicam a intenção: `itensFiltrados`, `buscarPosicao()`, `ehDono`. Proibido `x`, `dados2`, `teste`.
- Tipos em `types/`. Sem `any` desnecessário. Props de componentes tipadas.
- Toda chamada à API dentro de `try/catch`, com mensagem para a pessoa usuária.
- Nenhum `console.log` esquecido, código comentado morto ou arquivo sem uso.
- Lógica fora das telas: filtros, montagem de link e validações ficam em funções puras (`utils/`, `schemas/`).
- Acessibilidade: `accessibilityLabel` em botões só com ícone, rótulo nos campos, bom contraste.
- Componentes repetidos viram componente (`CartaoItem`, `Chip`, `CampoTexto`).

## 7. Git e GitHub

- Branches: `main` (código final), `develop` (integração), `feature/...` saindo da `develop`.
- Branches planejadas: `feature/navegacao` (etapas 01 e 02), `feature/mural` (etapas 03 a 08), `feature/mapa` (etapa 09), `feature/publicar` (etapas 10 a 14), `feature/testes` (etapa 16), `feature/offline` (etapa 17). Não apague as branches após o merge.
- Merge de feature na `develop` ao fim de cada etapa de fechamento de branch. A `develop` vai para a `main` só na etapa 20.
- Commits: mínimo de 8, mensagens no padrão `feat: ...` ou `docs: ...`, sem acentos, como nos exemplos do PDF (seção 12).
- Antes de cada commit: `git status`, `git diff` lido pela pessoa, mensagem aprovada.
- Antes de trocar de branch: `git branch --show-current` e confirmação.

## 8. Qualidade (antes de dar uma etapa como concluída)

- `npx tsc --noEmit` sem erros.
- `npm test` passando, a partir da etapa 16.
- App abre no Expo Go e a funcionalidade da etapa foi testada no celular.
- Nenhuma tela quebrada com lista vazia, erro ou teclado aberto.

## 9. Protocolo de execução (o assistente deve seguir sempre)

1. Ler `docs/requisitos.md`, esta constituição e somente o arquivo da etapa atual.
2. Verificação de estado, apenas a partir da etapa 02 (na etapa 01 o projeto não existe ainda e não há nada a verificar):
   - `git status`, `git branch -a`, `git log --oneline -5`
   - listagem de `app/`, `components/` e `services/`
   - existência de `theme.ts`, `db.json` e `.env` (sem mostrar o conteúdo do `.env`)
3. Antes de cada comando: mostrar o comando exato, explicar em uma frase, e aguardar "ok".
4. Executar somente as tarefas da etapa. Marcar o checkbox de cada tarefa concluída.
5. Antes do primeiro commit do projeto, confirmar que `.gitignore` contém `node_modules/` e `.env`.
6. Ao fim, rodar o critério de pronto da etapa e mostrar o resultado.
7. Explicar cada arquivo novo em poucas linhas, com linguagem simples.
8. Parar. Não avançar para a próxima etapa sem a instrução "próxima etapa".
9. Se a etapa exigir algo fora do escopo ou um conflito com esta constituição, perguntar antes de agir.
