# Etapa 16: testes de unidade e de componente

## Objetivo
Escrever pelo menos 3 testes passando: 2 de unidade (caminho feliz e caminho triste) e 1 de componente.

## Branch
`feature/testes`. Ao fim: merge na `develop`.

## Referência
Guia: "Teste de unidade: o link do WhatsApp", "Teste de unidade: o filtro do mural", "Teste de componente: o Chip", "Rodar, tirar o print e juntar". PDF: seção 5.7, critério 12.

## Tarefas
- [ ] Criar `__tests__/whatsapp.test.ts`: o link começa com `https://wa.me/55` e contém o número (caminho feliz)
- [ ] Criar `__tests__/itens.test.ts`: `filtrarItens` com filtro `'perdido'` devolve só perdidos (caminho feliz)
- [ ] No mesmo arquivo: busca "bicicleta" devolve lista vazia (caminho triste)
- [ ] Criar `__tests__/Chip.test.tsx`: `fireEvent.press` chama `onPress` uma vez
- [ ] Rodar `npm test` e salvar o print em `docs/testes.png`
- [ ] Os imports de teste usam caminhos relativos (`'../utils/...'`)

## Fora do escopo
- Testes de telas inteiras.

## Critério de pronto
- [ ] `npm test` mostra 3 ou mais testes passando
- [ ] Há pelo menos 2 de unidade (um com caminho triste) e 1 de componente
- [ ] `docs/testes.png` salvo

## Commit
`test: adiciona testes de unidade e de componente`
