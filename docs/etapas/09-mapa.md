# Etapa 09: mapa do bairro

## Objetivo
Mostrar os itens abertos com coordenada em um mapa, e um mapa pequeno no detalhe. Depois, fechar a `feature/mapa`.

## Branch
`feature/mapa` (sai da `feature/mural`). Ao fim: merge na `develop`.

## Referência
Guia: "Instalar e criar o componente Mapa", "A aba Mapa", "O mapa pequeno no detalhe", "Testar no celular". PDF: RF05, critério 8.

## Tarefas
- [x] Instalar `react-native-maps` com `npx expo install react-native-maps`
- [x] Criar `components/Mapa.tsx` com props `itens` e `onSelecionar`, um `Marker` por item
- [x] Usar cor diferente para perdido e achado (vinda de `theme.ts`)
- [x] Mostrar título e local no balão, com `onCalloutPress` chamando `onSelecionar`
- [x] Centralizar o mapa na sua cidade (coordenada de referência em uma constante)
- [x] Em `app/(tabs)/mapa.tsx`: filtrar `status === 'aberto'` e itens com coordenada, e mostrar `Mapa`
- [x] Em `app/item/[id].tsx`: mostrar um mapa pequeno só se o item tiver coordenada
- [x] Testar no Expo Go no celular (o mapa não funciona no navegador)
- [ ] Fazer o merge de `feature/mapa` na `develop`

## Fora do escopo
- Chave do Google Maps (só para o APK, etapa 18).

## Critério de pronto
- [x] Um alfinete por item aberto com coordenada
- [x] Tocar no balão abre o detalhe
- [x] Itens sem coordenada não aparecem no mapa
- [ ] Merge da `feature/mapa` feito na `develop`

## Commit
`feat: mapa com alfinetes que abrem o detalhe`
