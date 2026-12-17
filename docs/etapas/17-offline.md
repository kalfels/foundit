# Etapa 17: modo offline com SQLite

## Objetivo
O mural abre sem internet, mostrando a última lista salva no aparelho, com um aviso de offline.

## Branch
`feature/offline` (sai da `develop`). Ao fim: merge na `develop`.

## Referência
Guia: "O banco no celular", "O recarregar com plano B", "O aviso no mural", "O teste que vale 1 ponto". PDF: RF10, critério 13.

## Tarefas
- [ ] Criar a branch `feature/offline` a partir da `develop`
- [ ] Instalar `expo-sqlite` com `npx expo install expo-sqlite`
- [ ] Criar `services/cache.ts` com `salvarMural(itens)` e `lerMural()`, usando uma tabela `itens (id TEXT PRIMARY KEY, dados TEXT)`
- [ ] `salvarMural` apaga a cópia antiga e insere a nova dentro de uma transação
- [ ] No `ItensContext`: após `listarItens()` dar certo, chamar `salvarMural`
- [ ] Se `listarItens()` falhar, chamar `lerMural()`: se houver itens, usar e marcar `offline`; se não, mostrar erro
- [ ] Mostrar faixa de aviso no mural quando `offline` for verdadeiro: "Você está offline. Mostrando o mural salvo."
- [ ] Não exigir publicar, resolver ou apagar offline

## Fora do escopo
- Fila offline (opcional, seção 17 do requisitos).

## Critério de pronto
- [ ] Com a API ligada, abrir o app salva a cópia
- [ ] Desligar a API e puxar a lista: itens continuam com o aviso de offline
- [ ] Ligar a API de novo: o aviso some

## Commit
`feat: mural offline com sqlite e aviso de offline`
