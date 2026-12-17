# Etapa 12: formulário de publicação (React Hook Form + Zod)

## Objetivo
Criar o formulário com as regras de validação e as mensagens de erro embaixo de cada campo. Ainda sem envio à API.

## Branch
`feature/publicar`.

## Referência
Guia: "Instalar e escrever as regras (schema)", "O CampoTexto", "A tela de publicar". PDF: RF07, critério 7 (parte de formulário).

## Tarefas
- [x] Instalar `react-hook-form`, `zod` e `@hookform/resolvers`
- [x] Criar `schemas/item.ts` com o schema Zod seguindo a tabela do RF07 (tipo, título 3 a 50, descrição 10 a 300, categoria, local com pelo menos 3)
- [x] Usar `z.enum` para tipo e categoria
- [x] Criar `components/CampoTexto.tsx` usando `Controller`, `TextInput` e a mensagem de erro
- [x] Criar os chips de tipo (Perdi / Achei) e de categoria (6 categorias)
- [x] Montar `app/novo.tsx` com `useForm` e `zodResolver`
- [x] Mostrar o erro embaixo de cada campo ao tentar enviar
- [x] Deixar o envio em uma função `enviar` que ainda não grava (vem na etapa 13)

## Fora do escopo
- POST, câmera e GPS (etapa 13).

## Critério de pronto
- [x] Enviar com tudo vazio mostra erros em todos os campos
- [x] Título "ab" mostra "pelo menos 3 letras" e não envia
- [x] Os chips selecionam tipo e categoria
- [x] Usar `z.infer` para o tipo do formulário

## Commit
`feat: formulario de publicacao com react hook form e zod`
