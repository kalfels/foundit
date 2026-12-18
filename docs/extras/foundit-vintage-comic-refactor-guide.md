# Guia de Refatoração Visual — FoundIt (Estilo Gibi Vintage)

## 1. Objetivo

Transformar a interface atual do aplicativo **FoundIt** (React Native / Expo) de um visual genérico azul/branco para uma identidade **Vintage Comic / Gibi Retrô**, inspirada na ilustração oficial do app (papel envelhecido, contorno em tinta nanquim, sombras secas sem desfoque e paleta quente).

---

## 2. Regras de Design (Checklist para a IA Refatoradora)

* **Paleta de Papel e Tinta:** Substituir todos os fundos `#FFFFFF` e `#F8F9FA` por tons de papel creme (`#FDF8EC`) e papel jornal envelhecido (`#F2E8D0`). Textos principais e bordas devem usar `#1F1A17`.
* **Contornos de Quadrinho:** Cards, botões, inputs, badges e o banner principal devem ter `borderWidth` visível (`1.5` ou `2.5`) em `#1F1A17`.
* **Sombra Dura (Hard Shadow):** Em vez de sombras borradas (`elevation` suave), aplicar o objeto `tema.sombraGibi` (`shadowOffset: { width: 3, height: 3 }`, `shadowOpacity: 1`, `shadowRadius: 0`).
* **Cantos Menos Arredondados:** Reduzir os `borderRadius` excessivos para remeter a quadros de HQ (`pequeno: 4`, `medio: 8`, `grande: 14`).
* **Consistência de Chaves:** Manter as chaves originais de `tema.cores`, `tema.raio` e `tema.espacamento` para evitar quebras em componentes não alterados.

---

### 2.1 Fontes

npx expo install @expo-google-fonts/bangers @expo-google-fonts/comic-neue expo-font

## 3. Atualização do `theme.ts`

Substitua o conteúdo atual do `theme.ts` pelo código abaixo:

```ts
export const tema = {
  fontes: {
    titulo: 'Bangers_400Regular',
    corpo: 'ComicNeue_400Regular',
    corpoNegrito: 'ComicNeue_700Bold',
  },
  cores: {
    principal: '#C84B31',        // Vermelho/terracota retrô (substitui #1864AB)
    destaque: '#F2C14E',         // Amarelo gibi (botão "+ Publicar" e destaques)
    perdido: '#B23A22',          // Vermelho tijolo vintage
    achado: '#3D6B59',           // Verde musgo/retrô
    azulRetro: '#2D546B',        // Azul petróleo da arte (links, filtro ativo)
    branco: '#FDF8EC',           // Off-white / papel creme
    fundo: '#F2E8D0',            // Papel jornal envelhecido (fundo das telas)
    superficie: '#FDF8EC',       // Fundo dos cards, inputs e callouts
    texto: '#1F1A17',            // Tinta nanquim (preto quente)
    textoSecundario: '#5C5046',  // Marrom acinzentado
    borda: '#1F1A17',            // Contorno preto de quadrinho
    bordaSuave: '#D4C5A9',       // Divisórias internas mais leves
  },
  raio: {
    pequeno: 4,
    medio: 8,
    grande: 14,
  },
  espacamento: {
    pequeno: 8,
    medio: 16,
    grande: 24,
  },
  borda: {
    fina: 1.5,
    grossa: 2.5,
  },
  sombraGibi: {
    shadowColor: '#1F1A17',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
};
```

---

## 4. Alterações por Tela e Componente

### 4.1. Card de Item (Compartilhado entre Mural e Perfil)

* **Container do Card:** `backgroundColor: tema.cores.superficie`, `borderWidth: tema.borda.grossa`, `borderColor: tema.cores.borda`, `borderRadius: tema.raio.medio`, aplicar `...tema.sombraGibi`.
* **Caixa do Ícone (chave, carteira, patinha, roupa):** `backgroundColor: tema.cores.fundo`, `borderWidth: tema.borda.fina`, `borderColor: tema.cores.borda`, `borderRadius: tema.raio.pequeno`. Ícone em `tema.cores.texto`.
* **Badges (`ACHADO` / `PERDIDO`):**
  * Fundo: `tema.cores.achado` ou `tema.cores.perdido`.
  * Borda: `borderWidth: tema.borda.fina`, `borderColor: tema.cores.borda`, `borderRadius: tema.raio.pequeno`.
  * Texto: `color: tema.cores.branco`, `fontWeight: '900'`, `letterSpacing: 0.8`.
* **Tipografia:** Título em `tema.cores.texto` (`fontWeight: '800'`), subtítulo/localização em `tema.cores.textoSecundario`.

```tsx
const cardStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tema.cores.superficie,
    borderRadius: tema.raio.medio,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    padding: tema.espacamento.medio,
    marginBottom: tema.espacamento.medio,
    ...tema.sombraGibi,
  },
  caixaIcone: {
    width: 60,
    height: 60,
    borderRadius: tema.raio.pequeno,
    backgroundColor: tema.cores.fundo,
    borderWidth: tema.borda.fina,
    borderColor: tema.cores.borda,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: tema.espacamento.medio,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: tema.raio.pequeno,
    borderWidth: tema.borda.fina,
    borderColor: tema.cores.borda,
    marginBottom: 4,
  },
  badgeTexto: {
    color: tema.cores.branco,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  tituloItem: {
    color: tema.cores.texto,
    fontSize: 16,
    fontWeight: '800',
  },
  subtituloItem: {
    color: tema.cores.textoSecundario,
    fontSize: 13,
    marginTop: 2,
  },
});
```

---

### 4.2. Tela Mural (`Mural`)

* **Fundo da tela:** `tema.cores.fundo`.
* **Banner com a imagem vintage:** Inserir dentro de `ListHeaderComponent` da `FlatList` (para rolar junto com a lista e não ocupar espaço fixo).
  * *Nota:* Substitua o caminho do `require` pelo caminho real da imagem em `assets/`.
* **Barra de Busca (`Buscar pelo título`):** `backgroundColor: tema.cores.superficie`, `borderWidth: tema.borda.grossa`, `borderColor: tema.cores.borda`, `borderRadius: tema.raio.medio`, `placeholderTextColor: tema.cores.textoSecundario`.
* **Filtros (`Todos`, `Perdidos`, `Achados`):**
  * Ativo: `backgroundColor: tema.cores.azulRetro`, texto `tema.cores.branco`, `borderWidth: tema.borda.grossa`, `borderColor: tema.cores.borda`, `...tema.sombraGibi`.
  * Inativo: `backgroundColor: tema.cores.superficie`, texto `tema.cores.texto`, `borderWidth: tema.borda.fina`, `borderColor: tema.cores.borda`.
* **Botão Flutuante (`+ Publicar`):**
  * `backgroundColor: tema.cores.destaque` (amarelo HQ).
  * Texto em `tema.cores.texto` (`fontWeight: '900'`).
  * `borderWidth: tema.borda.grossa`, `borderColor: tema.cores.borda`, `borderRadius: tema.raio.medio`, `...tema.sombraGibi`.

```tsx
// Exemplo de Banner no ListHeaderComponent
<View style={styles.bannerContainer}>
  <Image
    source={require('../assets/foundit-vintage.jpg')}
    style={styles.bannerImagem}
    resizeMode="cover"
  />
</View>

// Estilos adicionais do Mural
const muralStyles = StyleSheet.create({
  bannerContainer: {
    borderRadius: tema.raio.medio,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    overflow: 'hidden',
    marginBottom: tema.espacamento.medio,
    ...tema.sombraGibi,
  },
  bannerImagem: {
    width: '100%',
    height: 150,
  },
  filtroAtivo: {
    backgroundColor: tema.cores.azulRetro,
    borderColor: tema.cores.borda,
    borderWidth: tema.borda.grossa,
    borderRadius: tema.raio.pequeno,
    ...tema.sombraGibi,
  },
  filtroInativo: {
    backgroundColor: tema.cores.superficie,
    borderColor: tema.cores.borda,
    borderWidth: tema.borda.fina,
    borderRadius: tema.raio.pequeno,
  },
  botaoPublicar: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: tema.cores.destaque,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: tema.raio.medio,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    ...tema.sombraGibi,
  },
});
```

---

### 4.3. Tela Mapa (`Mapa`)

* **Callout (balão de detalhe do pin):** Estilizar como balão de fala de gibi:
  * `backgroundColor: tema.cores.superficie`
  * `borderWidth: tema.borda.grossa`
  * `borderColor: tema.cores.borda`
  * `borderRadius: tema.raio.medio`
  * `...tema.sombraGibi`
* **Link "Toque para ver o detalhe":** Usar `color: tema.cores.azulRetro` com `fontWeight: '700'`.
* **Pins:** Usar `tema.cores.perdido` e `tema.cores.achado` com contorno em `tema.cores.borda`.

---

### 4.4. Tela Perfil (`Perfil`)

* **Fundo da tela:** `tema.cores.fundo`.
* **Cabeçalho ("Olá, Bruno" / "Meus anúncios"):** Texto principal em `tema.cores.texto`, subtítulo em `tema.cores.textoSecundario`.
* **Lista de anúncios:** Reutiliza o estilo de Card da seção `4.1`.
* **Botão `Sair`:**
  * `backgroundColor: tema.cores.superficie`
  * `borderColor: tema.cores.perdido`
  * `borderWidth: tema.borda.grossa`
  * `borderRadius: tema.raio.medio`
  * `...tema.sombraGibi`
  * Texto em `tema.cores.perdido` (`fontWeight: '800'`).

---

### 4.5. Navegação — Barra Inferior (Bottom Tabs) e Header

* **Tab Bar:**
  * `tabBarStyle: { backgroundColor: tema.cores.superficie, borderTopWidth: 2, borderTopColor: tema.cores.borda }`
  * `tabBarActiveTintColor: tema.cores.principal`
  * `tabBarInactiveTintColor: tema.cores.textoSecundario`
* **Header:**
  * `headerStyle: { backgroundColor: tema.cores.superficie, borderBottomWidth: 2, borderBottomColor: tema.cores.borda }`
  * `headerTitleStyle: { color: tema.cores.texto, fontWeight: '900' }`

---

## 5. Instrução Rápida para o Refatorador de IA

> "Refatore o `theme.ts`, a configuração de navegação (Tabs/Header) e as telas `Mural`, `Mapa` e `Perfil` seguindo rigorosamente os tokens de cor, bordas, sombras secas (`sombraGibi`) e layouts definidos neste documento. Não altere a lógica de negócios, estado ou chamadas de API."