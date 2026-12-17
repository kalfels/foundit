# Etapa 15: configuração dos testes

## Objetivo
Instalar e configurar Jest com jest-expo e React Native Testing Library, e rodar `npm test` sem erros.

## Branch
`feature/testes` (sai da `develop`).

## Referência
Guia: "Instalar e configurar". PDF: seção 5.7, critério 12.

## Tarefas
- [ ] Criar a branch `feature/testes` a partir da `develop`
- [ ] Instalar com `npx expo install jest-expo jest @types/jest -- --save-dev`
- [ ] Instalar com `npm install --save-dev @testing-library/react-native`
- [ ] No `package.json`: `"scripts": { "test": "jest" }` e `"jest": { "preset": "jest-expo" }`
- [ ] Criar a pasta `__tests__/`
- [ ] Rodar `npm test` (sem testes ainda, a configuração deve estar pronta)

## Fora do escopo
- Escrever os testes (etapa 16).

## Critério de pronto
- [ ] `npm test` roda sem erro de configuração

## Commit
`docs: configura jest e react native testing library`
