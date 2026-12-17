import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { Aviso } from '../../components/Aviso';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';
import type { Item } from '../../types';

export default function MuralScreen() {
  const { itens, carregando, erro, carregarItens } = useItens();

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
      data={itens}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <CartaoProvisorio item={item} />}
      contentContainerStyle={styles.lista}
    />
  );
}

function CartaoProvisorio({ item }: { item: Item }) {
  return (
    <View style={styles.cartao}>
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text style={styles.local}>{item.local}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: tema.espacamento.grande },
  lista: { padding: tema.espacamento.medio, gap: tema.espacamento.medio },
  cartao: {
    padding: tema.espacamento.medio,
    borderRadius: tema.raio.medio,
    backgroundColor: tema.cores.superficie,
    borderWidth: 1,
    borderColor: tema.cores.borda,
  },
  titulo: { color: tema.cores.texto, fontSize: 16, fontWeight: '700' },
  local: { color: tema.cores.textoSecundario, marginTop: 4 },
});
