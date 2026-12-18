import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { CartaoItem } from '../../components/CartaoItem';
import { Chip } from '../../components/Chip';
import { useItens } from '../../contexts/ItensContext';
import { useAuth } from '../../contexts/AuthContext';
import { tema } from '../../theme';
import { filtrarItens, type FiltroTipo } from '../../utils/itens';
import type { Item } from '../../types';

const bannerOrigem = require('../../assets/foundit-vintage.jpg');

const ITENS_POR_PAGINA = 10;
const ATRASO_CARREGAMENTO_MS = 500;

const filtros: { valor: FiltroTipo; texto: string }[] = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'perdido', texto: 'Perdidos' },
  { valor: 'achado', texto: 'Achados' },
];

export default function MuralScreen() {
  const { itens, carregando, erro, carregarItens } = useItens();
  const { usuario } = useAuth();
  const [tipo, setTipo] = useState<FiltroTipo>('todos');
  const [busca, setBusca] = useState('');
  const [limite, setLimite] = useState(ITENS_POR_PAGINA);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const timerCarregamento = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visiveis = useMemo(() => filtrarItens(itens, tipo, busca), [itens, tipo, busca]);

  const cancelarCarregamento = () => {
    if (timerCarregamento.current) clearTimeout(timerCarregamento.current);
    timerCarregamento.current = null;
    setCarregandoMais(false);
  };

  const mudarFiltro = (novoTipo: FiltroTipo) => {
    cancelarCarregamento();
    setTipo(novoTipo);
    setLimite(ITENS_POR_PAGINA);
  };

  const mudarBusca = (texto: string) => {
    cancelarCarregamento();
    setBusca(texto);
    setLimite(ITENS_POR_PAGINA);
  };

  const aoChegarNoFim = () => {
    if (carregandoMais || limite >= visiveis.length) return;
    setCarregandoMais(true);
    timerCarregamento.current = setTimeout(() => {
      timerCarregamento.current = null;
      setLimite((atual) => atual + ITENS_POR_PAGINA);
      setCarregandoMais(false);
    }, ATRASO_CARREGAMENTO_MS);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View style={styles.bannerContainer}>
          <Image source={bannerOrigem} style={styles.bannerImagem} resizeMode="contain" />
        </View>
        <TextInput
          accessibilityLabel="Buscar item pelo título"
          placeholder="Buscar pelo título"
          placeholderTextColor={tema.cores.textoSecundario}
          value={busca}
          onChangeText={mudarBusca}
          style={styles.busca}
        />
        <View style={styles.chips}>
          {filtros.map((filtro) => (
            <Chip
              key={filtro.valor}
              texto={filtro.texto}
              ativo={tipo === filtro.valor}
              onPress={() => mudarFiltro(filtro.valor)}
            />
          ))}
        </View>
      </View>

      <Conteudo
        itens={itens}
        tipo={tipo}
        visiveis={visiveis}
        limite={limite}
        aoChegarNoFim={aoChegarNoFim}
        carregandoMais={carregandoMais}
        carregando={carregando}
        erro={erro}
        carregarItens={carregarItens}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Publicar um item"
        onPress={() => router.push(usuario ? '/novo' : { pathname: '/login', params: { next: 'novo' } })}
        style={styles.botaoPublicar}>
        <Text style={styles.textoPublicar}>+ Publicar</Text>
      </Pressable>
    </View>
  );
}

type ConteudoProps = {
  itens: Item[];
  tipo: FiltroTipo;
  visiveis: Item[];
  limite: number;
  aoChegarNoFim: () => void;
  carregandoMais: boolean;
  carregando: boolean;
  erro: string | null;
  carregarItens: () => void;
};

function Conteudo({
  itens,
  tipo,
  visiveis,
  limite,
  aoChegarNoFim,
  carregandoMais,
  carregando,
  erro,
  carregarItens,
}: ConteudoProps) {
  if (carregando && itens.length === 0) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={tema.cores.principal} />
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Aviso mensagem={erro} onTentarDeNovo={carregarItens} />
      </View>
    );
  }

  if (itens.length === 0) {
    return (
      <View style={styles.centro}>
        <Aviso mensagem="Nenhum item por aqui ainda." />
      </View>
    );
  }

  return (
    <FlatList
      data={visiveis.slice(0, limite)}
      keyExtractor={(item) => `${tipo}-${item.id}`}
      renderItem={({ item, index }) => (
        <CartaoItem item={item} indice={index} onPress={() => router.push(`/item/${item.id}`)} />
      )}
      onEndReached={() => {
        if (limite < visiveis.length) aoChegarNoFim();
      }}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        carregandoMais ? (
          <View style={styles.rodape}>
            <ActivityIndicator size="small" color={tema.cores.principal} />
          </View>
        ) : undefined
      }
      contentContainerStyle={styles.lista}
      ListEmptyComponent={<Aviso mensagem="Nenhum item encontrado com esses filtros." />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topo: { padding: tema.espacamento.medio, gap: tema.espacamento.medio },
  bannerContainer: {
    borderRadius: tema.raio.grande,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    backgroundColor: tema.cores.superficie,
    overflow: 'hidden',
    ...tema.sombraGibi,
  },
  bannerImagem: { width: '100%', height: 155 },
  busca: {
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    borderRadius: tema.raio.medio,
    paddingHorizontal: tema.espacamento.medio,
    paddingVertical: tema.espacamento.pequeno,
    backgroundColor: tema.cores.superficie,
    color: tema.cores.texto,
  },
  chips: { flexDirection: 'row', gap: tema.espacamento.pequeno },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: tema.espacamento.grande },
  lista: { padding: tema.espacamento.medio, paddingBottom: 96, gap: tema.espacamento.medio },
  rodape: { paddingVertical: tema.espacamento.medio, alignItems: 'center' },
  botaoPublicar: {
    position: 'absolute',
    right: tema.espacamento.medio,
    bottom: tema.espacamento.medio,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: tema.raio.medio,
    borderWidth: tema.borda.grossa,
    borderColor: tema.cores.borda,
    backgroundColor: tema.cores.destaque,
    ...tema.sombraGibi,
  },
  textoPublicar: { color: tema.cores.texto, fontWeight: '900' },
});
