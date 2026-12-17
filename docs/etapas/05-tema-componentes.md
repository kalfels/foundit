# Etapa 05: tema e componentes base

## Objetivo
Criar o arquivo de tema e os componentes reutilizáveis que as próximas telas vão usar. Esta é a etapa do visual.

## Branch
`feature/mural`.

## Referência
Guia: "O arquivo de tema", "Chip", "BotaoAcao", "Aviso", "Pintar a navegação com o tema", "A cara do app".
PDF: seção 5.5 (StyleSheet + arquivo de tema, animação), critério 11, RF02 (estados).

## Tarefas
- [x] Criar `theme.ts` na raiz com as cores, raio e espaçamento em um único objeto `tema`
- [x] Garantir que perdido e achado são bem diferentes e que o texto branco aparece sobre as cores principais
- [x] Criar `components/Chip.tsx` com props tipadas (`texto`, `ativo`, `onPress`) e `accessibilityState`
- [x] Criar `components/BotaoAcao.tsx` com a prop `texto`, `vazado` e `carregando`, e animação `Animated.spring` ao pressionar
- [x] Criar `components/Aviso.tsx` com `mensagem` e `onTentarDeNovo?`; o botão só aparece se a prop vier
- [x] Aplicar o tema em `app/_layout.tsx` (`headerStyle`, `contentStyle`) e em `app/(tabs)/_layout.tsx` (`sceneStyle`, cores da aba)
- [x] Confirmar que não há cor solta (`'#`) nos componentes e telas

## Fora do escopo
- Mural com dados (etapa 06).
- Biblioteca de estilo além de `StyleSheet`.

## Critério de pronto
- [x] Chip muda de cor e só um fica ativo
- [x] BotaoAcao afunda ao toque e volta com efeito de mola
- [x] Aviso mostra o botão "Tentar de novo" só quando recebe `onTentarDeNovo`
- [x] Cores do cabeçalho e da aba vêm de `theme.ts`

## Commit
`feat: cria tema e componentes chip, botao e aviso`
