# Etapa 18: APK com EAS (opcional, recomendado)

## Objetivo
Gerar o APK para instalar o app sem o Expo Go. Não vale nota, mas conta no portfólio.

## Branch
`develop`.

## Referência
Guia: "Conta e configuração", "Liberar o http e apontar para a sua API", "O cuidado com o mapa", "Gerar, instalar e testar". PDF: seção 5.8.

## Tarefas
- [ ] Criar conta gratuita em expo.dev (em grupo, basta uma)
- [ ] Instalar `npm install -g eas-cli`, depois `eas login` e `eas build:configure`
- [ ] Em `eas.json`, perfil `preview` com `"distribution": "internal"`, `"android": { "buildType": "apk" }` e `env` com a URL da API na rede local
- [ ] Instalar `npx expo install expo-build-properties`
- [ ] Em `app.json`, dentro de `plugins`: `["expo-build-properties", { "android": { "usesCleartextTraffic": true } }]`
- [ ] Ajustar `app.json`: `name`, `slug`, `android.package` (ex.: `com.seunome.foundit`), ícone e permissões
- [ ] Gerar com `eas build -p android --profile preview` e aguardar (10 a 30 minutos)
- [ ] Instalar o APK no celular com a API ligada na mesma rede e testar o fluxo completo
- [ ] Sem chave do Google Maps, o mapa no APK deve mostrar uma lista de pontos no lugar

## Fora do escopo
- Publicar na Google Play (não é obrigatório).

## Critério de pronto
- [ ] Link de download do APK disponível
- [ ] App instalado funciona com a API na rede local

## Commit
`feat: configura eas e apk de preview`
