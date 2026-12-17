# Etapa 03: API (json-server), tipos e serviço

## Objetivo
Criar o banco de dados da API, as variáveis de ambiente, os tipos e o serviço que busca os itens.

## Branch
`feature/mural` (sai da `develop`).

## Referência
Guia: "Criar o db.json com lugares da sua cidade", "Ligar o json-server e testar pelo celular", "O .env e o Axios", "Os tipos do app", "O serviço dos itens".
PDF: seção 5.3 (formato do item e usuário), RF02.

## Tarefas
- [x] Criar a branch `feature/mural` a partir da `develop`
- [x] Criar `db.json` na raiz com pelo menos 5 itens (perdidos e achados, com e sem coordenada) e 2 usuários, no formato da seção 5.3 do PDF
- [x] Usar lugares reais da sua cidade
- [x] Adicionar o script `"api": "json-server db.json --host 0.0.0.0"` no `package.json`
- [x] Rodar `npm run api` e abrir `http://SEU_IP:3000/itens` no navegador do celular
- [x] Criar `.env` com `EXPO_PUBLIC_API_URL=http://SEU_IP:3000` (não versionar)
- [x] Criar `.env.example` com a mesma chave e um IP de exemplo (versionar)
- [x] Criar `types/index.ts` com os tipos `Item`, `Usuario`, `Tipo` (perdido | achado), `Status` (aberto | resolvido) e `Categoria`
- [x] Criar `services/api.ts` com a instância do Axios usando a URL do `.env`
- [x] Criar `services/itens.ts` com a função `listarItens()`, com `try/catch`

## Fora do escopo
- POST, PATCH e DELETE (etapas 13 e 14).
- Context (etapa 04).

## Critério de pronto
- [x] `http://SEU_IP:3000/itens` abre no celular
- [x] `listarItens()` devolve o array tipado (`Promise<Item[]>`, validado pelo `tsc`; sem tela que a chame ainda)
- [x] `.env` não aparece em `git status`
- [x] `npx tsc --noEmit` sem erros

## Commit
`feat: cria db.json, tipos e servico da api`
