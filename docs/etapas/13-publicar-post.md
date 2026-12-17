# Etapa 13: POST, câmera e GPS

## Objetivo
Publicar o item na API com foto da câmera e localização do GPS, tratando as permissões negadas. O mural deve mostrar o item novo sem fechar o app.

## Branch
`feature/publicar`.

## Referência
Guia: "O POST no serviço e no Context", "Instalar e declarar as permissões", "O hook de localização", "A câmera em tela cheia", "Ligar os dois na tela de publicar", "Testar as permissões". PDF: RF07, RF08, critério 7 e 8.

## Tarefas
- [ ] Criar `criarItem(dados)` em `services/itens.ts` com `POST /itens`
- [ ] Ao enviar, montar o item com `status: 'aberto'`, `criadoEm`, `usuarioId`, `nomeContato` e `whatsapp` do usuário logado
- [ ] Adicionar `publicar(dados)` no `ItensContext` que chama o serviço e atualiza a lista
- [ ] Se a API falhar, mostrar mensagem de erro na tela
- [ ] Instalar `expo-camera` e `expo-location` com `npx expo install`
- [ ] Declarar as permissões no `app.json` (mensagens de câmera e localização)
- [ ] Criar `hooks/useLocalizacao.ts`: pede permissão e busca a posição só quando a pessoa toca o botão
- [ ] Criar `components/CameraCaptura.tsx` com `onFoto(uri)`: pede permissão e tira a foto
- [ ] Em `app/novo.tsx`: botão "Tirar foto" (mostra miniatura) e "Usar minha localização" (mostra que foi marcada)
- [ ] Se a permissão for negada, mostrar mensagem e permitir publicar sem foto e sem coordenada
- [ ] Ao publicar com sucesso, voltar ao mural com o item no topo

## Fora do escopo
- Resolver e apagar (etapa 14).

## Critério de pronto
- [ ] Item publicado aparece no mural e no mapa
- [ ] Foto aparece no cartão
- [ ] Negar a permissão de localização mostra mensagem e ainda publica
- [ ] `db.json` ganha o item novo
- [ ] Testar a API desligada: aparece mensagem de erro

## Commit
`feat: foto pela camera e localizacao no formulario`
