# FoundIt! - Requisitos do Projeto Final (Módulo 2)

Fonte: PDF "Desenvolvimento Mobile - React Native T1 - Projeto Final - Módulo 2" (SCTEC).
Guia passo a passo: https://desenvolvedor-mobile-reactnative-t1.github.io/guia-projeto-final-foundit/

Em caso de divergência entre este resumo e o PDF do professor, vale o PDF.

---

## 1. Desafio

Desenvolver um app mobile em **React Native (Expo)** chamado **FoundIt! - Achados e perdidos do bairro**.

O aplicativo deverá:

- mostrar um mural com os objetos perdidos e achados, com busca e filtro (Perdidos / Achados);
- mostrar os detalhes de cada item, com foto, local e um ponto no mapa;
- ter um botão "É meu!" (ou "Eu achei!") que abre o WhatsApp de quem publicou, com a mensagem já escrita;
- mostrar todos os itens em um mapa do bairro;
- continuar mostrando o mural sem internet (modo offline), com a última lista salva no aparelho;
- deixar a pessoa entrar (login) para publicar um item, com foto tirada pela câmera e localização do GPS;
- permitir que só quem publicou marque o item como resolvido (devolvido) ou apague o anúncio.

Aprendizados aplicados:

- **Fundamentos (S1–S2):** componentes, JSX, props, useState, useEffect e StyleSheet.
- **Navegação e armazenamento (S3):** Expo Router com abas, pilha, rota dinâmica e modal.
- **Formulários (S4):** React Hook Form + Zod com mensagens de erro.
- **TypeScript, listas e API (S5):** tipos, FlatList e Axios com json-server (GET, POST, PATCH, DELETE).
- **Recursos nativos (S6):** câmera, localização, mapa, Linking/Share e animações.
- **React Native profissional (S7):** Context, login com SecureStore, rotas protegidas e .env.
- **Testes e Clean Code (S8–S10):** testes automatizados com Jest e React Native Testing Library e boas práticas de organização.

---

## 2. Wireframe e fluxo esperado

As 4 telas principais: **Mural (lista)**, **Detalhe (item/[id])**, **Publicar (só logado)** e **Mapa do bairro**. A quinta tela, o **Login**, é um formulário simples de e-mail e senha.

O visual é livre: escolha cores, ícones e fontes com a sua identidade. O que importa é a ideia geral e o fluxo entre as telas.

Fluxo esperado do usuário:

1. Abrir o app e ver o Mural carregado da API (com indicador de carregamento).
2. Filtrar por Perdidos/Achados e digitar na busca; limpar a busca para ver tudo de novo.
3. Tocar em um item e abrir o Detalhe (`item/[id]`), com foto, local e mapa.
4. Tocar em "É meu!" (ou "Eu achei!") e o WhatsApp abrir com a mensagem pronta.
5. Abrir a aba Mapa e tocar em um alfinete para chegar ao Detalhe.
6. Tocar em "+ Publicar": sem login, vai para o Login; depois de entrar, abre a tela Publicar.
7. Preencher o formulário (com os erros aparecendo nos campos), tirar a foto, marcar a localização e publicar.
8. Voltar ao Mural com o item novo no topo e vê-lo em Perfil > Meus anúncios.
9. No Detalhe do próprio item, marcar como resolvido ou apagar.
10. Desligar a API e abrir o Mural de novo: os itens continuam lá, com o aviso de offline.

---

## 3. Mapa de rotas (Expo Router)

| Arquivo / rota | Tela | Observação |
|---|---|---|
| `app/(tabs)/index.tsx` | Mural | Aba inicial: lista da API, filtro, busca e offline |
| `app/(tabs)/mapa.tsx` | Mapa | Um alfinete por item aberto com coordenada |
| `app/(tabs)/perfil.tsx` | Perfil | Convite para entrar ou Meus anúncios + Sair |
| `app/item/[id].tsx` | Detalhe | Rota dinâmica: lê o id com `useLocalSearchParams`; item inexistente mostra aviso |
| `app/novo.tsx` | Publicar | Modal protegido: só com login (`Stack.Protected`) |
| `app/login.tsx` | Login | Modal: só aparece para quem não está logado |

---

## 4. Resultados esperados (entrega)

O projeto pode ser feito **individualmente ou em grupo de até 3 pessoas**. Em grupo, todos os integrantes precisam ter commits no repositório e aparecer no vídeo.

Ao final, deverá ser entregue:

- Um repositório público no GitHub com o app funcionando (Expo + TypeScript).
- O arquivo `db.json` com os dados iniciais da API (json-server).
- Um arquivo `README.md` caprichado (é a capa do portfólio).
- Um histórico de commits com branches de feature.
- Pelo menos 3 testes automatizados passando com `npm test`.
- Opcional (recomendado pelo professor): o APK do app gerado com o EAS, com o link de download no README.
- Um vídeo de até 8 minutos demonstrando o app rodando no celular e explicando o código.
- Os links submetidos no AVA (em grupo, cada integrante envia os mesmos links).

**Links obrigatórios** (enviar no AVA):

- link do repositório público do projeto no GitHub;
- link de acesso ao vídeo (Google Drive com acesso de leitor para qualquer pessoa com o link, ou YouTube como vídeo "não listado");
- nome dos integrantes do grupo (se for em grupo).

**Prazo de entrega: 15/02/2027 até às 22h.**

Importante:

1. Será considerada como data final de entrega a última atualização no repositório do projeto no GitHub. Não modifique o código até receber sua nota.
2. Não esqueça de submeter todos os links no AVA. Os links não submetidos terão penalidade na nota.
3. Projetos com plágio (cópia da internet ou de colegas) recebem nota 0. Você pode consultar materiais, documentação, o código do Meu Perfil Dev e até pedir auxílio à IA, desde que adapte ao desafio e saiba explicar cada linha com segurança. No vídeo você vai explicar partes do seu código.
4. Não é obrigatório publicar na Google Play nem gerar o APK. Mesmo assim, o professor gostaria que você gerasse o APK (seção 5.8) e deixasse o link no README: ele não vale nota, mas permite instalar o app sem o Expo Go e conta muito no portfólio.

---

## 5. Passo a passo sugerido

1. Crie o projeto: `npx create-expo-app@latest foundit --template blank-typescript`, suba para o GitHub e instale o Expo Router (como na Aula 07).
2. Crie o `db.json` (seção 5.3), rode `npx json-server db.json --host 0.0.0.0` e confira no navegador do celular se `http://SEU_IP:3000/itens` abre.
3. Crie as pastas da seção 5.2, o `types/index.ts` com o tipo `Item` e o `services/api.ts` com o Axios e o `.env`.
4. **RF01** Monte as abas (Mural, Mapa, Perfil) com telas vazias, só com um título.
5. **RF02** Mural: busque os itens e mostre na FlatList. Depois, carregando/erro/vazio e, por último, filtro e busca.
6. **RF03, RF04** Detalhe (`app/item/[id].tsx`) e o botão do WhatsApp.
7. **RF05** Mapa com os alfinetes.
8. **RF06** Login, AuthContext e a aba Perfil.
9. **RF07, RF08** Tela de publicar: primeiro o formulário com RHF + Zod, depois o POST, depois a câmera e o GPS.
10. **RF09** Ações do dono: resolver e apagar.
11. **RF10** Modo offline: salve a lista no aparelho e teste com a API desligada.
12. Capriche no visual, faça as animações e revise o código (seção 5.6).
13. Escreva os testes (seção 5.7) e confira se `npm test` passa.
14. Opcional (recomendado): gere o APK (seção 5.8), instale no celular e teste com a API ligada.
15. Feche o projeto: README com prints, APK (se der tempo), vídeo e links no AVA.

---

## 6. Organização do projeto

Estrutura mínima (os nomes dos arquivos dentro das pastas são sugestões):

```
foundit/
├── app/                      telas (Expo Router)
│   ├── _layout.tsx           Providers + pilha + rotas protegidas
│   ├── (tabs)/
│   │   ├── _layout.tsx       as 3 abas
│   │   ├── index.tsx         Mural
│   │   ├── mapa.tsx          Mapa
│   │   └── perfil.tsx        Perfil
│   ├── item/[id].tsx         Detalhe (rota dinâmica)
│   ├── novo.tsx              Publicar (só logado)
│   └── login.tsx             Login
├── components/               CartaoItem, Chip, CampoTexto, BotaoAcao...
├── contexts/                 AuthContext (e outros, se usar)
├── hooks/                    useLocalizacao (opcional)
├── schemas/                  item.ts (Zod)
├── services/                 api.ts, itens.ts, auth.ts, sessao.ts, cache.ts
├── types/                    index.ts
├── utils/                    funções puras (filtro, link do WhatsApp...)
├── __tests__/                testes (Jest + RNTL)
├── db.json                   dados da API
├── .env                      EXPO_PUBLIC_API_URL
└── README.md
```

**Regra de ouro:** as telas não chamam o Axios direto. Elas chamam funções de `services/` (por exemplo `listarItens()` e `criarItem()`).

---

## 7. A API (json-server)

Crie o arquivo `db.json` na raiz do projeto com **pelo menos 5 itens** (misture perdidos e achados, com e sem coordenada) e **pelo menos 2 usuários**. Use lugares reais da sua cidade.

Formato de cada item:

```json
{
  "itens": [
    {
      "id": "1",
      "tipo": "achado",
      "titulo": "Chave com chaveiro de coruja",
      "descricao": "Molho com 3 chaves e um chaveiro de coruja azul.",
      "categoria": "Chaves",
      "local": "Praça XV, perto do parquinho",
      "coordenada": { "latitude": -27.5965, "longitude": -48.5492 },
      "foto": "",
      "status": "aberto",
      "criadoEm": "2026-11-20T14:30:00.000Z",
      "usuarioId": "1",
      "nomeContato": "Ana",
      "whatsapp": "48999990001"
    }
  ],
  "usuarios": [
    { "id": "1", "nome": "Ana", "email": "ana@foundit.app", "senha": "123456", "whatsapp": "48999990001" }
  ]
}
```

| Campo | Valores possíveis / observação |
|---|---|
| `tipo` | `perdido` ou `achado` |
| `categoria` | Documentos, Eletrônicos, Chaves, Pets, Roupas, Outros |
| `coordenada` | `{ latitude, longitude }` ou `null` (sem ponto no mapa) |
| `foto` | endereço da foto tirada no celular, ou `""` (sem foto: mostre um ícone da categoria) |
| `status` | `aberto` ou `resolvido` |
| `usuarioId` / `nomeContato` / `whatsapp` | copiados do usuário logado na hora de publicar |

Rotas que o app vai usar:

- `GET /itens`
- `POST /itens`
- `PATCH /itens/:id` (só o status)
- `DELETE /itens/:id`
- `GET /usuarios?email=...` (login)

Rode com `--host 0.0.0.0` e coloque o IP do seu computador no `.env`.

---

## 8. Requisitos funcionais (RF)

### RF01 — Navegação com Expo Router

O app deve ter **3 abas** (Mural, Mapa e Perfil, com ícones), uma **rota dinâmica** para o detalhe (`item/[id]`) e as telas de **Publicar** e **Login** abrindo por cima (pilha). A tela de publicar deve ser **protegida**: quem não está logado é levado para o login (use `Stack.Protected`).

### RF02 — Mural com lista, filtro e busca

A aba Mural busca os itens na API com Axios e mostra cada um em um cartão dentro de uma **FlatList** (com `keyExtractor`). O cartão mostra: foto (ou ícone da categoria), selo PERDIDO/ACHADO, título e local. Tocar no cartão abre o detalhe.

- **Estados:** indicador de carregando, mensagem de erro amigável (com botão "Tentar de novo") se a API estiver desligada, e mensagem quando a lista estiver vazia.
- **Filtro:** chips Todos / Perdidos / Achados.
- **Busca:** campo de texto que filtra pelo título (pode incluir descrição e local).
- **Resolvidos:** aparecem apagadinhos (ou com selo RESOLVIDO) no fim da lista.
- **Botão "+ Publicar":** leva para a tela de publicar (ou para o login).

Dica do enunciado: o filtro e a busca não precisam ir para a API. Filtre a lista que já está no estado.

### RF03 — Detalhe do item

A tela `app/item/[id].tsx` pega o id com `useLocalSearchParams` e mostra: foto grande (ou ícone), selo, título, descrição, categoria, local, quando foi publicado e por quem. Se o item tiver coordenada, mostre um **mapa pequeno** com o alfinete no lugar.

### RF04 — Botão "É meu!" no WhatsApp e compartilhar

Para quem **não** publicou o item, mostre um botão que abre o WhatsApp de quem publicou, com a mensagem pronta, usando `Linking.openURL` (Aula 16). O texto muda conforme o tipo:

- item ACHADO → "É meu!"
- item PERDIDO → "Eu achei!"

Inclua também um botão **Compartilhar** com a Share API do React Native. Itens resolvidos **não** mostram o botão do WhatsApp.

### RF05 — Mapa do bairro

A aba Mapa usa o `react-native-maps` (Aula 17) e mostra um **Marker** para cada item aberto que tenha coordenada, com cor diferente para perdido e achado, título e local no balão. Comece o mapa centralizado na sua cidade. Tocar no balão (`onCalloutPress`) abre o detalhe do item.

Atenção: o mapa funciona no Expo Go (Android e iPhone), não no navegador. Teste no celular.

### RF06 — Login, sessão e Perfil

- Faça o login com e-mail e senha buscando o usuário no json-server, igual ao da Aula 20 (login "de mentirinha", para aprender o fluxo).
- Guarde a sessão com o **expo-secure-store** e deixe o usuário logado em um **AuthContext**, para que qualquer tela saiba quem está usando o app.
- Ao abrir o app de novo, a pessoa continua logada.
- A aba **Perfil** mostra: sem login, um convite com botão "Entrar"; com login, o nome, a lista **Meus anúncios** (itens com o `usuarioId` dela) e o botão **Sair**.

### RF07 — Formulário de publicação (React Hook Form + Zod)

A tela de publicar usa **React Hook Form** com **Zod** (Aula 11) e mostra as mensagens de erro embaixo de cada campo.

| Campo | Componente | Regra (Zod) |
|---|---|---|
| Tipo | Chips: Perdi / Achei | obrigatório (`z.enum`) |
| Título | TextInput | de 3 a 50 caracteres |
| Descrição | TextInput multiline | de 10 a 300 caracteres |
| Categoria | Chips com as 6 categorias | obrigatória (`z.enum`) |
| Onde? | TextInput | pelo menos 3 caracteres |

Ao enviar, faça o **POST** em `/itens` com os dados do formulário + foto + coordenada + `status: 'aberto'` + `criadoEm` + os dados do usuário logado. Depois volte para o Mural, que já deve mostrar o item novo (sem precisar fechar o app). Se a API falhar, mostre uma mensagem de erro na tela.

### RF08 — Foto pela câmera e localização pelo GPS

Na tela de publicar, inclua:

- **Tirar foto do objeto** com o `expo-camera` (Aula 17): peça a permissão, tire a foto e mostre a miniatura antes de publicar. O endereço da foto (`uri`) vai no campo `foto`.
- **Usar minha localização** com o `expo-location` (Aula 16): peça a permissão, pegue a posição e mostre que ela foi marcada. Ela vai no campo `coordenada`.

Os dois são **opcionais para quem publica** (o item pode ir sem foto e sem ponto no mapa), mas **obrigatórios no seu código**. Se a permissão for negada, mostre uma mensagem e deixe publicar mesmo assim.

### RF09 — Ações do dono do anúncio (autorização)

Quando quem está logado é quem publicou (`usuario.id === item.usuarioId`), o detalhe mostra, no lugar do botão do WhatsApp:

- **Marcar como resolvido** → `PATCH /itens/:id` com `{ status: 'resolvido' }`. O item continua no mural, mas com o selo RESOLVIDO.
- **Apagar anúncio** → `DELETE /itens/:id`, com uma confirmação antes (por exemplo, "toque de novo para apagar" ou `Alert.alert`).

Ninguém mais vê esses botões. Esta é a diferença entre **autenticação** (quem é você) e **autorização** (o que você pode fazer), da Aula 20.

### RF10 — Modo offline (mínimo)

O mural precisa abrir sem internet, mostrando a última lista que veio da API.

- Toda vez que o `GET /itens` der certo, salve a lista no banco do celular com o **SQLite** (`expo-sqlite`, Aula 18).
- Se o `GET /itens` falhar (sem internet, API desligada), leia a lista salva e mostre no mural, com um aviso na tela, por exemplo: "Você está offline. Mostrando o mural salvo."
- Só mostre a mensagem de erro se não houver nada salvo (primeira vez que o app abre, sem internet).

Instale com `npx expo install expo-sqlite`. Uma tabela simples resolve: o id do item e o item inteiro em texto (JSON).

Como testar: abra o app com a API ligada, depois desligue o json-server (Ctrl + C) e puxe a lista para atualizar (ou feche e abra o app). Os itens continuam lá, com o aviso de offline. Publicar, resolver e apagar sem internet **não são exigidos** (podem mostrar a mensagem de erro normal).

---

## 9. Requisitos técnicos

| Conteúdo | Obrigatório? | Onde aparece |
|---|---|---|
| Expo + Expo Router (abas, pilha, rota dinâmica, modal) | Sim | RF01, RF03 |
| TypeScript (tipos para Item e Usuario, props tipadas) | Sim | Todo o projeto |
| Componentes próprios com props (pelo menos 3) | Sim | CartaoItem, Chip, BotaoAcao... |
| useState e useEffect | Sim | Telas e Context |
| FlatList | Sim | RF02, RF06 |
| Axios + json-server (GET, POST, PATCH, DELETE) e .env | Sim | RF02, RF07, RF09 |
| React Hook Form + Zod | Sim | RF07 |
| Context API (AuthContext) | Sim | RF06 |
| expo-secure-store e rota protegida | Sim | RF01, RF06 |
| expo-camera, expo-location e react-native-maps | Sim | RF05, RF08 |
| Linking e Share | Sim | RF04 |
| StyleSheet + arquivo de tema (cores em um lugar só) | Sim | Todo o projeto |
| Pelo menos 1 animação (Animated) | Sim | Cartão entrando, botão com mola... |
| useMemo / useCallback | Não (recomendado, Aula 21) | — |
| Testes com Jest + React Native Testing Library (pelo menos 3) | Sim | Seção 10 |
| APK gerado com EAS (preview) | Não (recomendado) | Seção 11 |
| Modo offline do mural com SQLite (expo-sqlite) | Sim | RF10 |
| Fila offline com SQLite, haptics, Reanimated, modo escuro | Opcional | Seção 13 |

Bibliotecas além dessas são permitidas, desde que você saiba explicar o que fazem. Não use templates prontos de app (como o template "tabs" do create-expo-app com telas de exemplo) sem adaptar.

---

## 10. Boas práticas (Clean Code) e testes

### Boas práticas

Neste projeto, aplicar o básico entra no critério 3 da avaliação:

- **Nomes que explicam:** `itensFiltrados`, `buscarPosicao()`, `ehDono`. Nada de `x`, `dados2`, `teste`.
- **Uma responsabilidade por arquivo:** telas em `app/`, peças em `components/`, API em `services/`, tipos em `types/`.
- **Sem repetição:** se o mesmo cartão ou botão aparece em duas telas, ele vira componente.
- **Sem sujeira:** nada de `console.log` esquecido, código comentado morto ou arquivos que não são usados.
- **Erros tratados:** toda chamada à API dentro de `try/catch`, com mensagem para a pessoa usuária.
- **Sem segredos no código:** a URL da API fica no `.env`.
- **Acessível:** rótulos nos campos, `accessibilityLabel` nos botões que só têm ícone e textos com bom contraste.

### Testes automatizados

Testes são **obrigatórios** neste projeto (Semana 8). O mínimo é **3 testes passando com `npm test`**, sendo:

- pelo menos **2 testes de unidade** (Jest) de funções suas, sem tela, cobrindo o **caminho feliz** e pelo menos **um caminho triste** (ex.: busca sem resultado, telefone com símbolos). Bons candidatos: a função que monta o link do WhatsApp e a função que filtra/busca os itens;
- pelo menos **1 teste de componente** (React Native Testing Library): renderizar um componente seu (um Chip, um cartão, um botão) e conferir o que aparece ou o que acontece ao tocar.

Para conseguir testar, tire a lógica de dentro das telas e coloque em funções puras na pasta `utils/` (recebem dados, devolvem resultado, sem tela e sem API).

Instalação:

```bash
npx expo install jest-expo jest @types/jest -- --save-dev
npm install --save-dev @testing-library/react-native
```

```json
// package.json
"scripts": { "test": "jest" },
"jest": { "preset": "jest-expo" }
```

Coloque no README o comando para rodar os testes e um print do resultado do `npm test` no terminal.

---

## 11. Geração do APK (EAS) — opcional

O APK é o arquivo de instalação do app no Android. Gerar o APK não é obrigatório e não vale nota, mas o professor gostaria que você gerasse e deixasse o link no README (Aula 21). Publicar na Google Play também não é obrigatório.

Passos:

1. Crie uma conta **gratuita** em expo.dev (em grupo, basta uma conta).
2. No terminal, na pasta do projeto: `npm install -g eas-cli`, depois `eas login` e `eas build:configure`.
3. No `eas.json`, use o perfil `preview` com `"buildType": "apk"` e a URL da API no `env`.
4. Gere: `eas build -p android --profile preview`. O build roda na nuvem do Expo (pode levar de 10 a 30 minutos na fila gratuita) e no final aparece um link e um QR Code para baixar o APK.
5. Instale no celular, ligue a API no computador (mesma rede Wi-Fi) e teste o app inteiro.
6. Coloque o link de download do APK no README.

```json
// eas.json
{
  "build": {
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" },
      "env": { "EXPO_PUBLIC_API_URL": "http://192.168.0.15:3000" }
    }
  }
}
```

Dois cuidados:

- **HTTP liberado:** o Android bloqueia endereços `http://` em apps instalados. Como o json-server não tem https, instale `npx expo install expo-build-properties` e coloque no `app.json`, em `plugins`: `["expo-build-properties", { "android": { "usesCleartextTraffic": true } }]`.
- **Mapa:** no Expo Go o mapa funciona sozinho, mas no APK o Google exige uma chave do Google Maps (`android.config.googleMaps.apiKey` no `app.json`). A chave é opcional neste projeto: sem ela, mostre uma lista dos pontos no lugar do mapa (o mapa é avaliado no Expo Go). Quem quiser, pode criar a chave no Google Cloud.

Ajuste também o `app.json`: `name`, `slug`, `android.package` (ex.: `com.seunome.foundit`), ícone e as mensagens de permissão da câmera e da localização.

---

## 12. Versionamento Git/GitHub

- Crie uma branch **`develop`** para concentrar os merges durante o desenvolvimento.
- Crie **pelo menos 2 branches de feature** a partir da `develop`, uma por funcionalidade (ex.: `feature/mural`, `feature/publicar`), e faça o merge de volta na `develop`. **Não exclua as branches** depois do merge.
- No final, faça o merge da `develop` na `main`. **Todo o código deve estar na `main` ao final do projeto.**
- **Commits mínimos: 8**, com mensagens descritivas. Em grupo, **todos** os integrantes devem ter commits.
- Não suba a pasta `node_modules` (confira o `.gitignore`).

Exemplos de commits:

- `feat: cria abas do mural, mapa e perfil`
- `feat: lista itens da api no mural com flatlist`
- `feat: adiciona filtro e busca no mural`
- `feat: abre whatsapp com mensagem pronta no detalhe`
- `feat: formulario de publicacao com react hook form e zod`
- `feat: foto pela camera e localizacao no formulario`
- `feat: login com authcontext e secure store`
- `docs: readme com prints e instrucoes`

---

## 13. Documentação no README.md

O README é a primeira coisa que um recrutador vê. Inclua, no mínimo:

- nome do app, o problema que ele resolve e os integrantes;
- **prints das telas** (ou um GIF do app funcionando);
- tecnologias utilizadas;
- como executar (instalar, rodar o json-server, ajustar o `.env`, abrir no Expo Go) e um login de teste;
- como rodar os testes (`npm test`) e um print do resultado;
- o link do vídeo e, se você gerou (recomendado), o link de download do APK.

---

## 14. Gravação de vídeo

Grave um vídeo de **até 8 minutos** abordando:

- Qual o problema que o app resolve? Demonstração no celular, no Expo Go ou com o APK instalado (tela espelhada ou filmada): mural com filtro, detalhe, WhatsApp, mapa, login, publicar com foto e localização, resolver e o modo offline (desligue a API e mostre o mural).
- Como executar o projeto (API + Expo) e os testes (rode o `npm test` no vídeo).
- Mostre no código e explique, com suas palavras: (1) como a tela de publicar valida e envia os dados; (2) como o app sabe quem está logado e quem é o dono do item.
- Como você (ou o grupo) organizou as tarefas antes de começar? Quais branches criou e para quê?
- O que você melhoraria se tivesse mais tempo?

Você poderá gravar na vertical ou na horizontal. É importante que apareça seu rosto (em grupo, todos os integrantes falam), em um local com boa iluminação e com a voz audível. Coloque o vídeo no Google Drive (leitor para qualquer pessoa com o link) ou no YouTube como "não listado" e envie o link no AVA.

---

## 15. Critérios de avaliação

Variação de nota de 0 (zero) a 10 (dez). Serão desconsiderados e receberão nota 0 os projetos que apresentarem **plágio** de soluções encontradas na internet ou de outros colegas. Você está livre para utilizar outras soluções como base, mas não é permitida a cópia.

| Nº | Critério | 0 | Parcial | Pleno |
|---|---|---|---|---|
| 1 | Gravação do vídeo | Não foi realizada | 0,50: abordou só parte dos tópicos do 5.11, não mostrou o app no celular ou não soube explicar o código | 1,00: todos os tópicos do 5.11, app no celular e código explicado com segurança |
| 2 | Versionamento com branches e commits | Não apresenta branches nem commits distintos | 0,25: sem develop, menos de 2 branches de feature, menos de 8 commits, mensagens pouco descritivas ou integrante sem commits | 0,50: main, develop e 2 branches de feature, pelo menos 8 commits descritivos (de todos do grupo) e todo o código na main |
| 3 | Organização, README e Clean Code | Código todo em poucos arquivos, sem README | 0,25: segue parte da estrutura 5.2, README incompleto (sem prints ou sem como executar) ou várias falhas da seção 5.6 | 0,50: segue a estrutura 5.2, README completo com prints (itens do 5.10) e código limpo conforme a seção 5.6 |
| 4 | Navegação (Expo Router) | Não usou Expo Router ou o app não navega | 0,25: tem as abas, mas falta a rota dinâmica do detalhe, as telas por cima ou a proteção da tela de publicar | 0,50: 3 abas com ícones, detalhe em `item/[id]`, publicar e login por cima e a tela de publicar protegida |
| 5 | Mural: lista, API e filtros | Itens fixos no código, sem API | 0,50: lista da API em FlatList, mas faltam os estados (carregando, erro, vazio) ou o filtro e a busca | 1,00: FlatList com dados da API via Axios, estados de carregando, erro e vazio, filtro por tipo, busca e resolvidos no fim |
| 6 | Detalhe, WhatsApp e compartilhar | Não tem tela de detalhe | 0,25: tem o detalhe, mas o botão do WhatsApp não abre com a mensagem pronta ou falta o compartilhar | 0,50: detalhe completo, botão "É meu!"/"Eu achei!" abrindo o WhatsApp com a mensagem e botão de compartilhar |
| 7 | Formulário (RHF + Zod) e POST | Não tem formulário de publicação | 0,50: publica, mas sem RHF + Zod, sem mensagens de erro nos campos ou o mural não atualiza depois | 1,00: RHF + Zod com as regras do RF07, erros embaixo dos campos, POST na API e mural atualizado sem fechar o app |
| 8 | Câmera, localização e mapa | Não usou nenhum recurso nativo | 0,50: usou só um ou dois entre câmera, localização e mapa, ou não tratou a permissão negada | 1,00: foto pela câmera, posição pelo GPS (com permissões tratadas) e mapa com um alfinete por item que abre o detalhe |
| 9 | Login, Context e ações do dono | Não tem login | 0,50: tem login, mas sem Context ou SecureStore, a sessão não continua ao reabrir, ou qualquer pessoa vê os botões do dono | 1,00: login com AuthContext e SecureStore, Perfil com meus anúncios e sair, e só o dono resolve (PATCH) e apaga (DELETE) |
| 10 | TypeScript | Projeto em JavaScript | 0,25: usa TypeScript, mas com muitos `any` ou sem o tipo do Item | 0,50: tipos para Item e Usuario, props dos componentes tipadas e sem `any` desnecessário |
| 11 | Interface, identidade e animação | Sem estilização | 0,50: estilizado, mas sem arquivo de tema, sem animação ou com telas quebradas | 1,00: visual caprichado com identidade própria, cores em um arquivo de tema e pelo menos 1 animação |
| 12 | Testes automatizados | Não fez testes ou nenhum teste passa | 0,50: tem testes passando, mas menos de 3, falta o teste de unidade ou o de componente, ou só testa o caminho feliz | 1,00: pelo menos 3 testes passando com `npm test`: no mínimo 2 de unidade (com caminho feliz e triste) e 1 de componente (RNTL) |
| 13 | Modo offline (mínimo) | O mural fica vazio ou só com erro sem internet | 0,50: salva a lista sem usar o SQLite (ex.: AsyncStorage), ou não mostra a cópia quando a API falha, ou não avisa que está offline | 1,00: salva a última lista no SQLite, mostra a cópia quando a API falha e avisa na tela que está offline |

---

## 16. Checklist final de entrega

Antes de enviar no AVA, confira:

- [ ] Criei o repositório público no GitHub (sem `node_modules`)
- [ ] Criei o `db.json` com pelo menos 5 itens e 2 usuários
- [ ] Montei as 3 abas, o detalhe em `item/[id]` e as telas de publicar e login
- [ ] O mural busca na API, mostra carregando/erro/vazio e tem filtro e busca
- [ ] O detalhe tem o botão do WhatsApp com a mensagem pronta e o compartilhar
- [ ] O mapa mostra um alfinete por item e abre o detalhe
- [ ] O login usa AuthContext e SecureStore e continua logado ao reabrir
- [ ] O Perfil mostra meus anúncios e o botão sair
- [ ] O formulário usa React Hook Form + Zod e mostra os erros nos campos
- [ ] Publiquei com foto da câmera e localização do GPS
- [ ] Só o dono vê os botões de resolver e apagar
- [ ] Usei TypeScript, um arquivo de tema e pelo menos 1 animação
- [ ] Revisei o código com a seção 5.6 (sem `console.log` esquecido)
- [ ] Conferi o código sugerido pela IA e consigo explicar cada parte
- [ ] Usei 2 branches de feature, fiz pelo menos 8 commits e deixei tudo na main
- [ ] Criei o README com prints e como executar
- [ ] Escrevi pelo menos 3 testes (2 de unidade e 1 de componente) e o `npm test` passa
- [ ] (Opcional, recomendado) Gerei o APK com EAS e coloquei o link no README
- [ ] Desliguei a API e o mural continuou aparecendo, com o aviso de offline
- [ ] Gravei o vídeo de até 8 minutos, com o app no celular e permissão de visualização via link
- [ ] Enviei os links no AVA dentro do prazo

---

## 17. Ideias para ir além (opcional)

Para quem terminou os RFs e quer deixar o app com cara de produto (nada aqui vale nota):

- **Fila offline** com expo-sqlite: publicar sem internet e enviar quando a conexão voltar (Aula 18).
- **Vibração** (expo-haptics) ao publicar ou marcar como resolvido.
- **Contador de devolvidos** no Perfil: "Você já ajudou 3 pessoas".
- **Filtro por categoria** e ordenação por "mais perto de mim" usando a localização.
- **Modo escuro** com `useColorScheme`.
- **Escolher a foto da galeria** com o expo-image-picker, além da câmera.
- **Back-end de verdade:** trocar o json-server por um serviço como Supabase ou Firebase, com upload da foto.
